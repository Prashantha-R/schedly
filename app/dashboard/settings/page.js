import Sidebar from "@/components/Sidebar";
import { getCurrentUser } from "@/lib/session";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export default async function SettingsPage() {
  await connectDB();

  const currentUser = await getCurrentUser();
  let user = null;

  if (currentUser?.id) {
    user = await User.findById(currentUser.id).select("-password");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4 max-w-2xl">
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              value={user?.name || ""}
              readOnly
              className="border border-gray-300 rounded-lg px-4 py-3 w-full bg-gray-50"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="border border-gray-300 rounded-lg px-4 py-3 w-full bg-gray-50"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Username</label>
            <input
              type="text"
              value={user?.username || ""}
              readOnly
              className="border border-gray-300 rounded-lg px-4 py-3 w-full bg-gray-50"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Timezone</label>
            <input
              type="text"
              value={user?.timezone || "Asia/Kolkata"}
              readOnly
              className="border border-gray-300 rounded-lg px-4 py-3 w-full bg-gray-50"
            />
          </div>
        </div>
      </main>
    </div>
  );
}