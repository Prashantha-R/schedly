import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Availability from "@/models/Availability";

export async function GET(req, context) {
  try {
    await connectDB();

    const params = await context.params;
    const username = params.username;

    const user = await User.findOne({ username });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const availability = await Availability.findOne({ userId: user._id });

    return NextResponse.json({ availability }, { status: 200 });
  } catch (error) {
    console.error("Public Availability Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch public availability" },
      { status: 500 }
    );
  }
}