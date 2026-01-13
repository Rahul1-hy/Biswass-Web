import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET(req: Request) {
  try {
    await connectDB();

    const userId =
      req.headers.get("x-user-id") ||
      req.headers.get("X-User-Id");

    console.log("FETCH USER ORDERS FOR:", userId);

    if (!userId) {
      return NextResponse.json([], { status: 200 });
    }

    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    console.log("ORDERS FOUND:", orders.length);

    return NextResponse.json(orders, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json([], { status: 500 });
  }
}
