import mongoose from "mongoose"

const PartnerSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    companyName: String,
    partnershipType: String,
    country: String,
    message: String,
  },
  { timestamps: true }
)

export default mongoose.models.Partner ||
  mongoose.model("Partner", PartnerSchema)
