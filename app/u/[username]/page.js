"use client";

import { use, useEffect, useState } from "react";
import axios from "axios";
import Loader from "@/components/Loader";
import TimeSlots from "@/components/TimeSlots";
import BookingForm from "@/components/BookingForm";
import { generateSlots } from "@/utils/generateSlots";
import toast from "react-hot-toast";

export default function PublicBookingPage({ params }) {
  const resolvedParams = use(params);
  const username = resolvedParams.username;

  const [user, setUser] = useState(null);
  const [availability, setAvailability] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchUserAndAvailability();
  }, []);

  useEffect(() => {
    if (selectedDate && availability) {
      generateAvailableSlots(selectedDate);
    }
  }, [selectedDate, availability]);

  const fetchUserAndAvailability = async () => {
    try {
      const [userRes, availabilityRes] = await Promise.all([
        axios.get(`/api/users/${username}`),
        axios.get(`/api/availability/${username}`),
      ]);

      setUser(userRes.data.user);
      setAvailability(availabilityRes.data.availability);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load booking page");
    } finally {
      setLoading(false);
    }
  };

  const generateAvailableSlots = (date) => {
    const parsedDate = new Date(`${date}T00:00:00`);

    const dayName = parsedDate
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();

    const dayAvailability = availability?.weeklyHours?.[dayName];

    if (!dayAvailability || !dayAvailability.length) {
      setSlots([]);
      setSelectedSlot("");
      return;
    }

    const { start, end } = dayAvailability[0];

    const generated = generateSlots(
      `${date}T${start}`,
      `${date}T${end}`,
      availability.duration
    );

    setSlots(generated);
    setSelectedSlot("");
  };

  const handleBookingSubmit = async (formData) => {
    try {
      setBookingLoading(true);

      const res = await axios.post("/api/bookings", {
        username,
        inviteeName: formData.inviteeName,
        inviteeEmail: formData.inviteeEmail,
        notes: formData.notes,
        selectedDate,
        selectedSlot,
      });

      toast.success(res.data.message || "Booking confirmed!");

      window.location.href = `/u/${username}/confirm`;
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Booking failed");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        User not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
          <p className="text-gray-600 mb-2">@{user.username}</p>
          <p className="text-gray-600">
            Book a {availability?.duration || 30}-minute meeting
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Date Picker */}
          <div className="bg-white rounded-2xl shadow-md p-6 min-h-[500px]">
            <h2 className="text-xl font-semibold mb-4">Choose a Date</h2>

            <input
              type="date"
              value={selectedDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 w-full"
            />
          </div>

          {/* Time Slots */}
          <div className="min-h-[500px]">
            <TimeSlots
              slots={slots}
              selectedSlot={selectedSlot}
              onSelect={setSelectedSlot}
            />
          </div>

          {/* Booking Form */}
          <div className="min-h-[500px]">
            <BookingForm
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              onSubmit={handleBookingSubmit}
              loading={bookingLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}