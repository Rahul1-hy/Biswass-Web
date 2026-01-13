import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    userId: String,
    type: String,
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.models.Application ||
  mongoose.model("Application", ApplicationSchema);
