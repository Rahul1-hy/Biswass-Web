import mongoose, { Schema } from "mongoose";

const counterSchema = new Schema({
  id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

export const Counter =
  mongoose.models.Counter || mongoose.model("Counter", counterSchema);

const ticketSchema = new Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    subject: String,
    priority: String,
    message: String,
    ticketNo: String,
  },
  { timestamps: true }
);

export const Ticket =
  mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);
