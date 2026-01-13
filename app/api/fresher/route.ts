import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { FresherApplication } from "@/models/FresherApplication"
import path from "path"
import fs from "fs/promises"

export async function POST(req: Request) {
  try {
    await connectDB()

    const formData = await req.formData()

    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const file = formData.get("cv") as File

    if (!file) {
      return NextResponse.json(
        { error: "CV is required" },
        { status: 400 }
      )
    }

    // ✅ 2MB limit
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json(
        { error: "CV must be under 2MB" },
        { status: 400 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploadDir = path.join(process.cwd(), "public/uploads")
    await fs.mkdir(uploadDir, { recursive: true })

    const filePath = path.join(uploadDir, file.name)
    await fs.writeFile(filePath, buffer)

    await FresherApplication.create({
      name,
      email,
      phone,
      cv: `/uploads/${file.name}`,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    )
  }
}
