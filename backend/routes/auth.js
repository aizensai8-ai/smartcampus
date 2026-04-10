import bcrypt from "bcryptjs";
import express from "express";
import { ADMIN_EMAIL } from "../config/env.js";
import { User } from "../models/user.js";
import { authMiddleware } from "../middleware/auth.js";
import { createToken, toPublicUser } from "../utils/auth.js";
import { getFirstZodMessage, loginSchema, signupSchema } from "../utils/schemas.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const payload = signupSchema.parse(req.body);
    const email = payload.email.toLowerCase();
    const existing = await User.findOne({ email });
    const passwordHash = await bcrypt.hash(payload.password, 10);

    if (existing) {
      res.status(409).json({ message: "An account with this email already exists." });
      return;
    }

    const user = await User.create({
      name: payload.usn,
      email,
      passwordHash,
      role: email === ADMIN_EMAIL ? "admin" : "user",
      usn: payload.usn,
      studentId: payload.usn,
      program: "Undeclared",
      yearLevel: "Year 1",
      advisor: "Campus support desk",
      appointments: [],
    });

    res.status(201).json({
      token: createToken(user),
      user: toPublicUser(user),
    });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid input");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to create account" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const payload = loginSchema.parse(req.body);
    const user = await User.findOne({ email: payload.email.toLowerCase() });

    if (!user) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const matches = await bcrypt.compare(payload.password, user.passwordHash);
    if (!matches) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    res.json({
      token: createToken(user),
      user: toPublicUser(user),
    });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid input");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to log in" });
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

export default router;
