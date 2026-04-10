import mongoose from "mongoose";

const supportMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, required: true },
  },
  { timestamps: true },
);

export const SupportMessage =
  mongoose.models.SupportMessage ?? mongoose.model("SupportMessage", supportMessageSchema);
