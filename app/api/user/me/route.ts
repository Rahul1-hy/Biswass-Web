import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(req: Request) {
  try {
    const supabaseId = req.headers.get("x-user-id");

    if (!supabaseId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    let user = await User.findOne({ supabaseId }).lean();

    // ✅ AUTO-CREATE USER IF NOT FOUND
    if (!user) {
      user = await User.create({
        supabaseId,
        email: "",
        firstName: "",
        middleName: "",
        lastName: "",
        phone: "",
      });
    }

    return NextResponse.json(user);
  } catch (err) {
    console.error("USER ME ERROR:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
