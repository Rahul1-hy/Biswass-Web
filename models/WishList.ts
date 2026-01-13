import mongoose from "mongoose";

const WishlistSchema = new mongoose.Schema(
  {
    userId: String,
    productId: String,
    title: String,
    price: Number,
    image: String,
  },
  { timestamps: true }
);

export default mongoose.models.Wishlist ||
  mongoose.model("Wishlist", WishlistSchema);
