import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function POST(req: Request) {
  try {
    await connectDB();

    // 1. Read the body ONLY ONCE
    const body = await req.json();
    
    const {
      orderId, // Added from your second block
      userId,
      items,
      shipping,
      coupon,
      discount,
      subtotal,
      tax,
      total,
    } = body;

    // 2. Validate required fields
    if (!orderId || !userId) {
      return NextResponse.json(
        { message: "orderId or userId missing" },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "Items missing" },
        { status: 400 }
      );
    }

    // 3. Create the order
    const order = await Order.create({
      orderId,
      userId,
      items,
      shipping,
      coupon,
      discount,
      subtotal,
      tax,
      total,
      status: "pending",
    });

    return NextResponse.json(
      { success: true, order },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Order save error:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Error saving order" },
      { status: 500 }
    );
  }
}
