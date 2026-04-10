import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    department: { type: String, required: true },
    image: { type: String, required: true },
    consultationFee: { type: Number, required: true },
    yearsExperience: { type: Number, required: true },
    rating: { type: Number, required: true },
    reviewsCount: { type: Number, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    services: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    nextAvailable: { type: String, required: true },
    clinic: { type: String, required: true },
    appointmentModes: { type: [String], default: [] },
    availabilityStatus: { type: String, required: true },
    responseTime: { type: String, required: true },
  },
  { timestamps: true },
);

export const Doctor = mongoose.models.Doctor ?? mongoose.model("Doctor", doctorSchema);
