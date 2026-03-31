"use client";

import { useState } from "react";

export default function BookingForm({
  selectedDate,
  selectedSlot,
  onSubmit,
  loading,
}) {
  const [formData, setFormData] = useState({
    inviteeName: "",
    inviteeEmail: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedSlot) return;

    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Book This Meeting</h2>

      {selectedDate && selectedSlot ? (
        <p className="text-sm text-gray-600 mb-4">
          Selected: <span className="font-medium">{selectedDate}</span> at{" "}
          <span className="font-medium">{selectedSlot}</span>
        </p>
      ) : (
        <p className="text-sm text-red-500 mb-4">
          Please select a date and time slot first.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="inviteeName"
          placeholder="Your Name"
          value={formData.inviteeName}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-3 w-full"
          required
        />

        <input
          type="email"
          name="inviteeEmail"
          placeholder="Your Email"
          value={formData.inviteeEmail}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-3 w-full"
          required
        />

        <textarea
          name="notes"
          placeholder="Additional Notes (optional)"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          className="border border-gray-300 rounded-lg px-4 py-3 w-full"
        />

        <button
          type="submit"
          disabled={!selectedDate || !selectedSlot || loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}