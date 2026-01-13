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

    await Subscriber.deleteOne({ email })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Unsubscribe failed" },
      { status: 500 }
    )
  }
}
