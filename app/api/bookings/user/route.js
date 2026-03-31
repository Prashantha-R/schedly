import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await Booking.find({ userId: currentUser.id }).sort({
      date: 1,
    });

    return NextResponse.json({ bookings }, { status: 200 });
  } catch (error) {
    console.error("Fetch User Bookings Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch meetings" },
      { status: 500 }
    );
  }
}