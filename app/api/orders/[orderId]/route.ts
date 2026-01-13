import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

interface Params {
  params: {
    orderId: string;
  };
}

export async function GET(req: Request, { params }: Params) {
  try {
    await connectDB();

    const userId =
      req.headers.get("x-user-id") ||
      req.headers.get("X-User-Id");

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { orderId } = params;

    // 🔐 userId + orderId BOTH match
    const order = await Order.findOne({
      orderId,
      userId,
    }).lean();

    if (!order) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(order, { status: 200 });
  } catch (err) {
    console.error("GET order details error:", err);
    return NextResponse.json(
      { message: "Failed to fetch order" },
      { status: 500 }
    );
  }
}
