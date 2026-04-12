import express from "express";
import { Announcement } from "../models/announcement.js";
import { Course } from "../models/course.js";
import { Facility } from "../models/facility.js";
import { SupportMessage } from "../models/support-message.js";
import { User } from "../models/user.js";
import { adminMiddleware, authMiddleware } from "../middleware/auth.js";
import { toPublicUser } from "../utils/auth.js";
import {
  announcementSchema,
  courseSchema,
  facilitySchema,
  getFirstZodMessage,
  supportMessageSchema,
  SUPPORT_STATUS_VALUES,
} from "../utils/schemas.js";
import {
  normalizeAnnouncement,
  normalizeCourse,
  normalizeFacility,
  normalizeSupportMessage,
} from "../utils/normalizers.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/announcements", async (_req, res) => {
  const announcements = await Announcement.find({}).sort({ publishedAt: -1 }).lean();
  res.json({ announcements: announcements.map(normalizeAnnouncement) });
});

router.post("/announcements", async (req, res) => {
  try {
    const payload = announcementSchema.parse(req.body);
    const existing = await Announcement.findOne({ id: payload.id });
    if (existing) {
      res.status(409).json({ message: "Announcement id already exists." });
      return;
    }
    const announcement = await Announcement.create(payload);
    res.status(201).json({ announcement: normalizeAnnouncement(announcement) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid announcement");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to create announcement" });
  }
});

router.patch("/announcements/:id", async (req, res) => {
  try {
    const payload = announcementSchema.partial().parse(req.body);
    const announcement = await Announcement.findOneAndUpdate({ id: req.params.id }, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!announcement) {
      res.status(404).json({ message: "Announcement not found." });
      return;
    }

    res.json({ announcement: normalizeAnnouncement(announcement) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid announcement update");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to update announcement" });
  }
});

router.delete("/announcements/:id", async (req, res) => {
  const announcement = await Announcement.findOneAndDelete({ id: req.params.id }).lean();
  if (!announcement) {
    res.status(404).json({ message: "Announcement not found." });
    return;
  }
  res.json({ announcement: normalizeAnnouncement(announcement) });
});

router.get("/courses", async (_req, res) => {
  const courses = await Course.find({}).sort({ createdAt: 1 }).lean();
  res.json({ courses: courses.map(normalizeCourse) });
});

router.post("/courses", async (req, res) => {
  try {
    const payload = courseSchema.parse(req.body);
    const existing = await Course.findOne({ $or: [{ id: payload.id }, { slug: payload.slug }] });
    if (existing) {
      res.status(409).json({ message: "Course id or slug already exists." });
      return;
    }
    const course = await Course.create(payload);
    res.status(201).json({ course: normalizeCourse(course) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid course");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to create course" });
  }
});

router.patch("/courses/:id", async (req, res) => {
  try {
    const payload = courseSchema.partial().parse(req.body);
    const course = await Course.findOneAndUpdate({ id: req.params.id }, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!course) {
      res.status(404).json({ message: "Course not found." });
      return;
    }

    res.json({ course: normalizeCourse(course) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid course update");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to update course" });
  }
});

router.delete("/courses/:id", async (req, res) => {
  const course = await Course.findOneAndDelete({ id: req.params.id }).lean();
  if (!course) {
    res.status(404).json({ message: "Course not found." });
    return;
  }
  res.json({ course: normalizeCourse(course) });
});

router.get("/facilities", async (_req, res) => {
  const facilities = await Facility.find({}).sort({ createdAt: 1 }).lean();
  res.json({ facilities: facilities.map(normalizeFacility) });
});

router.post("/facilities", async (req, res) => {
  try {
    const payload = facilitySchema.parse(req.body);
    const existing = await Facility.findOne({ $or: [{ id: payload.id }, { slug: payload.slug }] });
    if (existing) {
      res.status(409).json({ message: "Facility id or slug already exists." });
      return;
    }
    const facility = await Facility.create(payload);
    res.status(201).json({ facility: normalizeFacility(facility) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid facility");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to create facility" });
  }
});

router.patch("/facilities/:id", async (req, res) => {
  try {
    const payload = facilitySchema.partial().parse(req.body);
    const facility = await Facility.findOneAndUpdate({ id: req.params.id }, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!facility) {
      res.status(404).json({ message: "Facility not found." });
      return;
    }

    res.json({ facility: normalizeFacility(facility) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid facility update");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to update facility" });
  }
});

router.delete("/facilities/:id", async (req, res) => {
  const facility = await Facility.findOneAndDelete({ id: req.params.id }).lean();
  if (!facility) {
    res.status(404).json({ message: "Facility not found." });
    return;
  }
  res.json({ facility: normalizeFacility(facility) });
});

router.get("/support-messages", async (_req, res) => {
  const messages = await SupportMessage.find({}).sort({ createdAt: -1 }).lean();
  res.json({ messages: messages.map(normalizeSupportMessage) });
});

router.patch("/support-messages/:id", async (req, res) => {
  try {
    const payload = supportMessageSchema
      .pick({ status: true })
      .parse({ status: req.body.status ?? "" });

    if (!SUPPORT_STATUS_VALUES.includes(payload.status)) {
      res.status(400).json({ message: "Invalid support status." });
      return;
    }

    const message = await SupportMessage.findOneAndUpdate(
      { id: req.params.id },
      { status: payload.status },
      { new: true, runValidators: true },
    ).lean();

    if (!message) {
      res.status(404).json({ message: "Support message not found." });
      return;
    }

    res.json({ message: normalizeSupportMessage(message) });
  } catch (error) {
    const message = getFirstZodMessage(error, "Invalid support update");
    if (message) {
      res.status(400).json({ message });
      return;
    }
    res.status(500).json({ message: "Failed to update support message" });
  }
});

router.get("/users", async (_req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 }).lean();
  res.json({ users: users.map(toPublicUser) });
});

router.delete("/users/:id", async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id).lean();
  if (!user) {
    res.status(404).json({ message: "User not found." });
    return;
  }
  res.json({ user: toPublicUser(user) });
});

export default router;
