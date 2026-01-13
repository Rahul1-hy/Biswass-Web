import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Ticket, Counter } from "@/models/Ticket";

const PREFIX = "BIS";

async function getNextTicketNo() {
  const counter = await Counter.findOneAndUpdate(
    { id: "ticket" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  // pad with zeros e.g. 0001
  const padded = counter.seq.toString().padStart(4, "0");
  return `${PREFIX}${padded}`;
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const ticketNo = await getNextTicketNo();

    const ticket = await Ticket.create({
      ...body,
      ticketNo,
    });

    return NextResponse.json(
      {
        success: true,
        ticketNo: ticket.ticketNo,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
