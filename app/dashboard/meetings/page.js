"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "@/components/Sidebar";
import MeetingCard from "@/components/MeetingCard";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

export default function MeetingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("/api/bookings/user");
      setBookings(res.data.bookings || []);
    } catch (error) {
      toast.error("Failed to load meetings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Meetings</h1>

        {loading ? (
          <Loader />
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <p className="text-gray-600">No meetings booked yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {bookings.map((booking) => (
              <MeetingCard key={booking._id} booking={booking} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}