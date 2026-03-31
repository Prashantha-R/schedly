import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Schedule meetings without back-and-forth emails
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Schedly helps you share your availability and let others book time with you easily.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100"
          >
            Login
          </Link>
        </div>
      </section>
    </div>
  );
}