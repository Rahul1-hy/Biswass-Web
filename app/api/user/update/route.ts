import { NextResponse } from "next/server";
import {connectDB} from "@/lib/mongodb";
import User from "@/models/User";

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { supabaseId, ...updates } = body;

    await connectDB();

    await User.findOneAndUpdate(
      { supabaseId },
      updates,
      { new: true }
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}
