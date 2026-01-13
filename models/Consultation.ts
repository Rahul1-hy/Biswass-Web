import mongoose from "mongoose"

const ConsultationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    topic: { type: String, required: true },
    country: { type: String, required: true },
  },
  { timestamps: true }
)

export default mongoose.models.Consultation ||
  mongoose.model("Consultation", ConsultationSchema)
