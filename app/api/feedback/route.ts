import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Feedback from "@/models/Feedback"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { fullName, email, phone, rating, message } = body

    if (!fullName || !email || !rating || !message) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      )
    }

    await connectDB()

    await Feedback.create({
      fullName,
      email,
      phone,
      rating,
      message,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("FEEDBACK ERROR:", error)
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}
