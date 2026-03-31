import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Availability from "@/models/Availability";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const availability = await Availability.findOne({ userId: currentUser.id });

    return NextResponse.json({ availability }, { status: 200 });
  } catch (error) {
    console.error("Get Availability Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch availability" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { duration, timezone, weeklyHours } = await req.json();

    let availability = await Availability.findOne({ userId: currentUser.id });

    if (availability) {
      availability.duration = duration;
      availability.timezone = timezone;
      availability.weeklyHours = weeklyHours;
      await availability.save();
    } else {
      availability = await Availability.create({
        userId: currentUser.id,
        duration,
        timezone,
        weeklyHours,
      });
    }

    return NextResponse.json(
      { message: "Availability saved successfully", availability },
      { status: 200 }
    );
  } catch (error) {
    console.error("Save Availability Error:", error);
    return NextResponse.json(
      { error: "Failed to save availability" },
      { status: 500 }
    );
  }
}