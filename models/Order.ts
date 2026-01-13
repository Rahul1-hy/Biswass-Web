import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
    },

    userId: {
      type: String,
      required: true,
      index: true,
    },

    items: [
      {
        id: Number,
        title: String,
        price: Number,
        qty: Number,
        category: String,
      },
    ],

    shipping: {
      fullName: String,
      address: String,
      city: String,
      state: String,
      pincode: String,
      phone: String,
      email: String,
    },

    coupon: String,
    discount: Number,
    subtotal: Number,
    tax: Number,
    total: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      default: "pending",
    },
  },
  {
    timestamps: true, // 🔥 createdAt used in history
  }
);

export default mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);
