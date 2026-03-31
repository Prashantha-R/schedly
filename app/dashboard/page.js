import Sidebar from "@/components/Sidebar";
import { getCurrentUser } from "@/lib/session";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Booking from "@/models/Booking";

export default async function DashboardPage() {
  await connectDB();

  const currentUser = await getCurrentUser();
  let user = null;
  let meetingsCount = 0;

  if (currentUser?.id) {
    user = await User.findById(currentUser.id).select("-password");
    meetingsCount = await Booking.countDocuments({
      userId: currentUser.id,
      status: "confirmed",
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">
            Welcome{user?.name ? `, ${user.name}` : ""} 👋
          </h2>
          <p className="text-gray-600">
            Manage your availability, meetings, and booking link here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Public Booking Link</h3>
            <p className="text-sm text-gray-600 mb-2">
              Share this link with others
            </p>
            <p className="text-blue-600 break-all">
              {process.env.NEXT_PUBLIC_APP_URL}/u/{user?.username || "username"}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Upcoming Meetings</h3>
            <p className="text-3xl font-bold text-blue-600">{meetingsCount}</p>
            <p className="text-gray-600 mt-2">Confirmed meetings scheduled</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Timezone</h3>
            <p className="text-gray-600">{user?.timezone || "Asia/Kolkata"}</p>
          </div>
        </div>
      </main>
    </div>
  );
}