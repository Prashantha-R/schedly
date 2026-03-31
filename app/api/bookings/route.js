import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import Availability from "@/models/Availability";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      username,
      inviteeName,
      inviteeEmail,
      notes,
      selectedDate,
      selectedSlot,
    } = body;

    if (
      !username ||
      !inviteeName ||
      !inviteeEmail ||
      !selectedDate ||
      !selectedSlot
    ) {
      return NextResponse.json(
        { error: "Missing required booking fields" },
        { status: 400 }
      );
    }

    const user = await User.findOne({ username });

    if (!user) {
      return NextResponse.json(
        { error: "Host user not found" },
        { status: 404 }
      );
    }

    const availability = await Availability.findOne({ userId: user._id });

    const bookingDateTime = new Date(`${selectedDate}T${selectedSlot}:00`);

    if (isNaN(bookingDateTime.getTime())) {
      return NextResponse.json(
        { error: "Invalid booking date/time" },
        { status: 400 }
      );
    }

    // ✅ Check duplicate booking
    const existingBooking = await Booking.findOne({
      userId: user._id,
      date: bookingDateTime,
      status: "confirmed",
    });

    if (existingBooking) {
      return NextResponse.json(
        { error: "This time slot is already booked" },
        { status: 409 }
      );
    }

    const booking = await Booking.create({
      userId: user._id,
      inviteeName,
      inviteeEmail,
      notes: notes || "",
      date: bookingDateTime,
      duration: availability?.duration || 30,
      timezone: availability?.timezone || user.timezone || "Asia/Kolkata",
      status: "confirmed",
    });

    return NextResponse.json(
      {
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create Booking Error:", error);
    return NextResponse.json(
      {
        error: error.message || "Failed to create booking",
      },
      { status: 500 }
    );
  }
}