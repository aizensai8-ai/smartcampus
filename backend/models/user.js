import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    gender: { type: String, enum: ["male", "female"] },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    usn: { type: String, default: "" },
    studentId: { type: String, default: "" },
    program: { type: String, default: "" },
    yearLevel: { type: String, default: "" },
    advisor: { type: String, default: "" },
    appointments: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
