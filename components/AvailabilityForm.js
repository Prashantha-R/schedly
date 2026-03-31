"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const defaultWeeklyHours = {
  monday: [{ start: "09:00", end: "17:00" }],
  tuesday: [{ start: "09:00", end: "17:00" }],
  wednesday: [{ start: "09:00", end: "17:00" }],
  thursday: [{ start: "09:00", end: "17:00" }],
  friday: [{ start: "09:00", end: "17:00" }],
  saturday: [],
  sunday: [],
};

export default function AvailabilityForm() {
  const [duration, setDuration] = useState(30);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [weeklyHours, setWeeklyHours] = useState(defaultWeeklyHours);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {
    try {
      const res = await axios.get("/api/availability");

      if (res.data.availability) {
        setDuration(res.data.availability.duration || 30);
        setTimezone(res.data.availability.timezone || "Asia/Kolkata");
        setWeeklyHours(res.data.availability.weeklyHours || defaultWeeklyHours);
      }
    } catch (error) {
      console.log("No availability yet");
    }
  };

  const handleTimeChange = (day, field, value) => {
    setWeeklyHours((prev) => ({
      ...prev,
      [day]: [{ ...prev[day][0], [field]: value }],
    }));
  };

  const toggleDay = (day) => {
    setWeeklyHours((prev) => ({
      ...prev,
      [day]: prev[day].length ? [] : [{ start: "09:00", end: "17:00" }],
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/api/availability", {
        duration,
        timezone,
        weeklyHours,
      });

      toast.success(res.data.message || "Availability saved");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to save availability");
    } finally {
      setLoading(false);
    }
  };

  const days = Object.keys(weeklyHours);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-6">Set Your Weekly Availability</h2>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block font-medium mb-2">Meeting Duration</label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-4 py-3 w-full"
          >
            <option value={15}>15 Minutes</option>
            <option value={30}>30 Minutes</option>
            <option value={45}>45 Minutes</option>
            <option value={60}>60 Minutes</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">Timezone</label>
          <input
            type="text"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 w-full"
            placeholder="Asia/Kolkata"
          />
        </div>
      </div>

      <div className="space-y-4">
        {days.map((day) => {
          const active = weeklyHours[day].length > 0;

          return (
            <div
              key={day}
              className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleDay(day)}
                />
                <p className="font-medium capitalize">{day}</p>
              </div>

              {active ? (
                <div className="flex items-center gap-3">
                  <input
                    type="time"
                    value={weeklyHours[day][0].start}
                    onChange={(e) =>
                      handleTimeChange(day, "start", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2"
                  />

                  <span>to</span>

                  <input
                    type="time"
                    value={weeklyHours[day][0].end}
                    onChange={(e) =>
                      handleTimeChange(day, "end", e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              ) : (
                <p className="text-sm text-gray-500">Unavailable</p>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSave}
        disabled={loading}
        className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
      >
        {loading ? "Saving..." : "Save Availability"}
      </button>
    </div>
  );
}