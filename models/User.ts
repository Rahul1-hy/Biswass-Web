// models/User.ts
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    supabaseId: { type: String, required: true, unique: true },
    email: String,
    firstName: String,
    middleName: String,
    lastName: String,
    phone: String,
    avatar: String,
  },
  { timestamps: true }
);

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);
