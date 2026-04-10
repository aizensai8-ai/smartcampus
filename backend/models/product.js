import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    rating: { type: Number, required: true },
    ratingsCount: { type: Number, required: true },
    reviewsCount: { type: Number, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    specifications: { type: [String], default: [] },
    badge: { type: String, default: "" },
    estimatedDeliveryDays: { type: Number, required: true },
    supportEmail: { type: String, required: true },
  },
  { timestamps: true },
);

export const Product = mongoose.models.Product ?? mongoose.model("Product", productSchema);
