import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Establish connection
    await connectDB();

    // Create new document in MongoDB
    const newContact = await Contact.create({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      subject: body.subject,
      message: body.message,
    });

    return NextResponse.json({ 
      success: true, 
      message: "Message saved to database", 
      id: newContact._id 
    }, { status: 201 });

  } catch (error: any) {
    console.error("MongoDB Error:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Failed to save message" 
    }, { status: 500 });
  }
}
