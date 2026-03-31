"use client";

export default function TimeSlots({ slots, selectedSlot, onSelect }) {
  if (!slots.length) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-3">Available Time Slots</h2>
        <p className="text-gray-500">No slots available for this date.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Available Time Slots</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {slots.map((slot) => (
          <button
            key={slot}
            onClick={() => onSelect(slot)}
            className={`border rounded-xl px-4 py-3 text-center font-medium ${
              selectedSlot === slot
                ? "bg-blue-600 text-white border-blue-600"
                : "hover:bg-gray-100 border-gray-300"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}