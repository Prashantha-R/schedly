"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "token=; path=/; max-age=0";
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Availability", href: "/dashboard/availability" },
    { name: "Meetings", href: "/dashboard/meetings" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r shadow-sm p-6">
      <h2 className="text-3xl font-bold text-blue-600 mb-10">Schedly</h2>

      <nav className="flex flex-col gap-3">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-4 py-3 rounded-xl transition font-medium ${
              pathname === link.href
                ? "bg-blue-100 text-blue-700"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-10 w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600"
      >
        Logout
      </button>
    </aside>
  );
}