import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Partner from "@/models/Partner"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      fullName,
      email,
      phone,
      companyName,
      partnershipType,
      country,
      message,
    } = body

    if (!fullName || !email || !companyName || !partnershipType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    await connectDB()

    await Partner.create({
      fullName,
      email,
      phone,
      companyName,
      partnershipType,
      country,
      message,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("PARTNER ERROR:", error)
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}
