import mongoose, { Schema, models } from "mongoose"

const FresherSchema = new Schema(
  {
    name: String,
    email: String,
    phone: String,
    cv: String,
  },
  { timestamps: true }
)

export const FresherApplication =
  models.FresherApplication ||
  mongoose.model("FresherApplication", FresherSchema)
