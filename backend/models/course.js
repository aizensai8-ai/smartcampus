import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    code: { type: String, required: true },
    title: { type: String, required: true },
    department: { type: String, required: true },
    level: { type: String, required: true },
    credits: { type: Number, required: true },
    mode: { type: String, required: true },
    instructor: { type: String, required: true },
    schedule: { type: String, required: true },
    seatsAvailable: { type: Number, required: true },
    status: { type: String, required: true },
    overview: { type: String, required: true },
    outcomes: { type: [String], default: [] },
    tags: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const Course = mongoose.models.Course ?? mongoose.model("Course", courseSchema);
