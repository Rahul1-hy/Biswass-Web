import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { CandidateFeedback } from '@/models/CandidateFeedback';

export async function POST(req: Request) {
  try {
    await connectDB()

    const body = await req.json()

    await CandidateFeedback.create(body)

    return NextResponse.json(
      { ok: true },
      { status: 201 }
    )
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Failed to save feedback" },
      { status: 500 }
    )
  }
}
