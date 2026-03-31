import Sidebar from "@/components/Sidebar";
import AvailabilityForm from "@/components/AvailabilityForm";

export default function AvailabilityPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Availability</h1>
        <AvailabilityForm />
      </main>
    </div>
  );
}