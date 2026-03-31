export default function MeetingCard({ booking }) {
  const date = new Date(booking.date);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border">
      <h3 className="text-xl font-semibold mb-2">{booking.inviteeName}</h3>

      <p className="text-gray-600 mb-1">
        <span className="font-medium">Email:</span> {booking.inviteeEmail}
      </p>

      <p className="text-gray-600 mb-1">
        <span className="font-medium">Date:</span>{" "}
        {date.toLocaleDateString()}
      </p>

      <p className="text-gray-600 mb-1">
        <span className="font-medium">Time:</span>{" "}
        {date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <p className="text-gray-600 mb-1">
        <span className="font-medium">Timezone:</span> {booking.timezone}
      </p>

      {booking.notes && (
        <p className="text-gray-600 mt-2">
          <span className="font-medium">Notes:</span> {booking.notes}
        </p>
      )}
    </div>
  );
}