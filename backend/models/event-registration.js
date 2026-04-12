import mongoose from "mongoose";

const eventRegistrationSchema = new mongoose.Schema(
  {
    eventTitle: { type: String, required: true },
    eventDate: { type: String, required: true },
    participantName: { type: String, required: true },
    usn: { type: String, required: true },
    college: { type: String, required: true },
    email: { type: String, required: true },
  },
  { timestamps: true },
);

export const EventRegistration =
  mongoose.models.EventRegistration ??
  mongoose.model("EventRegistration", eventRegistrationSchema);
