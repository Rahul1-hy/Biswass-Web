import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { writeFile } from "fs/promises"
import path from "path"
import { JobApplication } from "@/models/JobApplication"

export async function POST(req: Request) {
  await connectDB()

  const formData = await req.formData()

  const file = formData.get("cv") as File
  if (!file) {
    return NextResponse.json({ error: "CV missing" }, { status: 400 })
  }

  if (file.size > 2 * 1024 * 1024) {
    return NextResponse.json(
      { error: "File exceeds 2MB" },
      { status: 400 }
    )
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const uploadDir = path.join(process.cwd(), "public/uploads")
  const filePath = path.join(uploadDir, file.name)

  await writeFile(filePath, buffer)

  await JobApplication.create({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    role: formData.get("role"),
    cv: `/uploads/${file.name}`,
  })

  return NextResponse.json({ ok: true })
}
