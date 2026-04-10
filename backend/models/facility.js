import mongoose from "mongoose";

const facilitySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    building: { type: String, required: true },
    floor: { type: String, required: true },
    hours: { type: String, required: true },
    status: { type: String, required: true },
    description: { type: String, required: true },
    services: { type: [String], default: [] },
    accessibility: { type: [String], default: [] },
    occupancy: { type: String, required: true },
    contact: { type: String, required: true },
  },
  { timestamps: true },
);

export const Facility = mongoose.models.Facility ?? mongoose.model("Facility", facilitySchema);
