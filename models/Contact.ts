import mongoose, { Schema, model, models } from "mongoose";

const ContactSchema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Reuse existing model if it exists to avoid re-compilation errors in Next.js
export default models.Contact || model("Contact", ContactSchema);
