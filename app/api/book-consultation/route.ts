import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Consultation from "@/models/Consultation"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { fullName, email, phone, topic, country } = body

    if (!fullName || !email || !phone || !topic || !country) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      )
    }

    await connectDB()

    await Consultation.create({
      fullName,
      email,
      phone,
      topic,
      country,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("BOOK ERROR:", error)
    return NextResponse.json(
      { error: "Database error" },
      { status: 500 }
    )
  }
}
