import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      supabaseId,
      email,
      firstName,
      middleName,
      lastName,
      phone,
      avatar,
    } = body;

    await connectDB();

    const exists = await User.findOne({ supabaseId });
    if (exists) {
      return NextResponse.json({ success: true });
    }

    await User.create({
      supabaseId,
      email,
      firstName,
      middleName,
      lastName,
      phone,
      avatar,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
