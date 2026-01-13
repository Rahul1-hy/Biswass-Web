import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Subscriber } from "@/models/Subscriber"

export async function POST(req: Request) {
  try {
    await connectDB()

    const { email } = await req.json()

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      )
    }

    // prevent duplicates
    const exists = await Subscriber.findOne({ email })
    if (exists) {
      return NextResponse.json(
        { message: "Already subscribed" },
        { status: 200 }
      )
    }

    await Subscriber.create({ email })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Subscription failed" },
      { status: 500 }
    )
  }
}
