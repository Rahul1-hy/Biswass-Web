import mongoose, { Schema, models } from "mongoose"

const FeedbackSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    rating: { type: String, required: true },
    feedback: { type: String, required: true },
  },
  { timestamps: true }
)

export const CandidateFeedback =
  models.Feedback || mongoose.model("Candidate-Feedback", FeedbackSchema)
