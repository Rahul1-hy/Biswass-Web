import mongoose, { Schema, models } from "mongoose";

const CartSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    items: [
      {
        id: Number,
        title: String,
        price: String,
        category: String,
        qty: Number,
      },
    ],
  },
  { timestamps: true }
);

export default models.Cart || mongoose.model("Cart", CartSchema);
