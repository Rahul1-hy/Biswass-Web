import { NextResponse } from "next/server";
import sharp from "sharp";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const form = await req.formData();

    const file = form.get("file") as File | null;
    const userId = form.get("userId") as string | null;
    const name = (form.get("name") as string | null) || "U";

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    let buffer: Buffer;

    // ---------- USER UPLOADED IMAGE ----------
    if (file) {
      const allowed = ["image/jpeg", "image/png", "image/webp"];

      if (!allowed.includes(file.type)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, WEBP allowed" },
          { status: 400 }
        );
      }

      buffer = await sharp(Buffer.from(await file.arrayBuffer()))
        .resize(512, 512, { fit: "cover" })
        .webp({ quality: 85 })
        .toBuffer();
    }

    // ---------- AUTO LETTER AVATAR ----------
    else {
      const initial = name.trim().charAt(0).toUpperCase();

      const svg = `
        <svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
          <rect width="512" height="512" rx="999" fill="#2563eb" />
          <text x="50%" y="55%" font-size="230" fill="white"
            text-anchor="middle" font-family="Arial" dominant-baseline="middle">
            ${initial}
          </text>
        </svg>
      `;

      buffer = await sharp(Buffer.from(svg)).webp().toBuffer();
    }

    // ---------- LOCAL PATH ----------
    const filename = `${userId}.webp`;
    const filePath = path.join(process.cwd(), "public", "avatars", filename);

    // save to /public/avatars
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/avatars/${filename}`;

    return NextResponse.json(
      {
        success: true,
        url: publicUrl,
        path: `/avatars/${filename}`,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
