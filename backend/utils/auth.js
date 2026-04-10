import jwt from "jsonwebtoken";
import { ADMIN_EMAIL, JWT_SECRET } from "../config/env.js";
import { publicUserSchema } from "./schemas.js";

export function resolveUserRole(user) {
  if (user.email?.toLowerCase() === ADMIN_EMAIL) {
    return "admin";
  }
  return user.role === "admin" ? "admin" : "user";
}

export function toPublicUser(user) {
  return publicUserSchema.parse({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    gender: user.gender,
    role: resolveUserRole(user),
    usn: user.usn ?? user.studentId,
    studentId: user.studentId,
    program: user.program,
    yearLevel: user.yearLevel,
    advisor: user.advisor,
  });
}

export function createToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "7d" },
  );
}
