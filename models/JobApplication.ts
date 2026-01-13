import mongoose, { Schema, models } from "mongoose"

const JobApplicationSchema = new Schema(
  {
    role: String,
    name: String,
    email: String,
    phone: String,
    cv: String, // file path
  },
  { timestamps: true }
)

export const JobApplication =
  models.JobApplication ||
  mongoose.model("JobApplication", JobApplicationSchema)
