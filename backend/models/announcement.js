import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    body: { type: String, required: true },
    priority: { type: String, required: true },
    publishedAt: { type: String, required: true },
    audience: { type: String, required: true },
  },
  { timestamps: true },
);

export const Announcement =
  mongoose.models.Announcement ?? mongoose.model("Announcement", announcementSchema);
