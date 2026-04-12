import { z } from "zod";

export const ANNOUNCEMENT_PRIORITY_VALUES = ["Low", "Medium", "High"];
export const COURSE_LEVEL_VALUES = ["Foundation", "Intermediate", "Advanced"];
export const COURSE_MODE_VALUES = ["On Campus", "Hybrid", "Online"];
export const FACILITY_STATUS_VALUES = ["Open", "Limited", "Maintenance"];
export const SUPPORT_STATUS_VALUES = ["Open", "In Progress", "Resolved"];

export const emailSchema = z.string().email();

export const publicUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  gender: z.enum(["male", "female"]).optional(),
  role: z.enum(["user", "admin"]),
  usn: z.string().optional(),
  studentId: z.string().optional(),
  program: z.string().optional(),
  yearLevel: z.string().optional(),
  advisor: z.string().optional(),
});

export const signupSchema = z.object({
  email: emailSchema,
  password: z.string().min(6),
  usn: z.string().min(4),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
});

export const announcementSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(2),
  category: z.string().min(2),
  body: z.string().min(10),
  priority: z.enum(ANNOUNCEMENT_PRIORITY_VALUES),
  publishedAt: z.string().min(4),
  audience: z.string().min(2),
});

export const courseSchema = z.object({
  id: z.string().min(2),
  slug: z.string().min(2),
  code: z.string().min(2),
  title: z.string().min(2),
  department: z.string().min(2),
  level: z.enum(COURSE_LEVEL_VALUES),
  credits: z.number().positive(),
  mode: z.enum(COURSE_MODE_VALUES),
  instructor: z.string().min(2),
  schedule: z.string().min(2),
  seatsAvailable: z.number().int().min(0),
  status: z.enum(["Open", "Full", "Waitlist"]),
  overview: z.string().min(10),
  outcomes: z.array(z.string().min(1)),
  tags: z.array(z.string().min(1)),
});

export const facilitySchema = z.object({
  id: z.string().min(2),
  slug: z.string().min(2),
  name: z.string().min(2),
  category: z.string().min(2),
  building: z.string().min(2),
  floor: z.string().min(1),
  hours: z.string().min(2),
  status: z.enum(FACILITY_STATUS_VALUES),
  description: z.string().min(10),
  services: z.array(z.string().min(1)),
  accessibility: z.array(z.string().min(1)),
  occupancy: z.string().min(2),
  contact: z.string().min(5),
});

export const supportSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  subject: z.string().min(3),
  message: z.string().min(10),
});

export const supportMessageSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  subject: z.string(),
  message: z.string(),
  category: z.string(),
  status: z.enum(SUPPORT_STATUS_VALUES),
  createdAt: z.string(),
});

export const eventRegistrationSchema = z.object({
  eventTitle: z.string().min(2),
  eventDate: z.string().min(4),
  participantName: z.string().min(2),
  usn: z.string().min(4),
  college: z.string().min(2),
  email: z.string().email(),
});

export function getFirstZodMessage(error, fallback) {
  if (error instanceof z.ZodError) {
    return error.issues[0]?.message ?? fallback;
  }
  return null;
}
