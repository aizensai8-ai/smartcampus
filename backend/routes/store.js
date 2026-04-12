import express from "express";
import { Announcement } from "../models/announcement.js";
import { Course } from "../models/course.js";
import { EventRegistration } from "../models/event-registration.js";
import { Facility } from "../models/facility.js";
import { SupportMessage } from "../models/support-message.js";
import { authMiddleware } from "../middleware/auth.js";
import { toPublicUser } from "../utils/auth.js";
import { normalizeAnnouncement, normalizeCourse, normalizeFacility, normalizeEventRegistration } from "../utils/normalizers.js";
import { getFirstZodMessage, supportSchema, eventRegistrationSchema } from "../utils/schemas.js";

const router = express.Router();

router.get("/announcements", async (_req, res) => {
  const announcements = await Announcement.find({}).sort({ publishedAt: -1 }).lean();
  res.json({ announcements: announcements.map(normalizeAnnouncement) });
});

router.get("/courses", async (_req, res) => {
  const courses = await Course.find({}).sort({ createdAt: 1 }).lean();
  res.json({ courses: courses.map(normalizeCourse) });
});

router.get("/facilities", async (_req, res) => {
  const facilities = await Facility.find({}).sort({ createdAt: 1 }).lean();
  res.json({ facilities: facilities.map(normalizeFacility) });
});

router.get("/portal", authMiddleware, async (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

router.post("/support", async (req, res) => {
  try {
    const payload = supportSchema.parse(req.body);
    const subject = payload.subject.toLowerCase();
    const category = subject.includes("event")
      ? "Events"
      : subject.includes("facility")
        ? "Facilities"
        : "General";

    const message = await SupportMessage.create({
      ...payload,
      category,
      status: "Open",
    });

    res.status(201).json({
      message: "Your support request has been received.",
      id: message._id.toString(),
    });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid message");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to send message" });
  }
});

router.post("/event-registrations", async (req, res) => {
  try {
    const payload = eventRegistrationSchema.parse(req.body);
    const reg = await EventRegistration.create(payload);
    res.status(201).json({ registration: normalizeEventRegistration(reg) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid registration");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to save registration" });
  }
});

export default router;
