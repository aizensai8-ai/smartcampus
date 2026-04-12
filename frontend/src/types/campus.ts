export type AnnouncementPriority = "Low" | "Medium" | "High";

export type CourseLevel = "Foundation" | "Intermediate" | "Advanced";

export type CourseMode = "On Campus" | "Hybrid" | "Online";

export type FacilityStatus = "Open" | "Limited" | "Maintenance";

export type SupportStatus = "Open" | "In Progress" | "Resolved";

export interface CampusAnnouncement {
  id: string;
  title: string;
  category: string;
  body: string;
  priority: AnnouncementPriority;
  publishedAt: string;
  audience: string;
}

export interface CampusCourse {
  id: string;
  slug: string;
  code: string;
  title: string;
  department: string;
  level: CourseLevel;
  credits: number;
  mode: CourseMode;
  instructor: string;
  schedule: string;
  seatsAvailable: number;
  status: "Open" | "Full" | "Waitlist";
  overview: string;
  outcomes: string[];
  tags: string[];
}

export interface CampusFacility {
  id: string;
  slug: string;
  name: string;
  category: string;
  building: string;
  floor: string;
  hours: string;
  status: FacilityStatus;
  description: string;
  services: string[];
  accessibility: string[];
  occupancy: string;
  contact: string;
}

export interface SupportFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface SupportMessage extends SupportFormData {
  id: string;
  category: string;
  status: SupportStatus;
  createdAt: string;
}

export interface UserSession {
  id?: string;
  name: string;
  email: string;
  isAuthenticated: boolean;
  gender?: "male" | "female";
  role?: "user" | "admin";
  usn?: string;
  studentId?: string;
  program?: string;
  yearLevel?: string;
  advisor?: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  gender?: "male" | "female";
  role: "user" | "admin";
  usn?: string;
  studentId?: string;
  program?: string;
  yearLevel?: string;
  advisor?: string;
}

export interface AdminAnnouncementPayload {
  id: string;
  title: string;
  category: string;
  body: string;
  priority: AnnouncementPriority;
  publishedAt: string;
  audience: string;
}

export interface AdminCoursePayload {
  id: string;
  slug: string;
  code: string;
  title: string;
  department: string;
  level: CourseLevel;
  credits: number;
  mode: CourseMode;
  instructor: string;
  schedule: string;
  seatsAvailable: number;
  status: "Open" | "Full" | "Waitlist";
  overview: string;
  outcomes: string[];
  tags: string[];
}

export interface EventRegistration {
  id: string;
  eventTitle: string;
  eventDate: string;
  participantName: string;
  usn: string;
  college: string;
  email: string;
}

export interface EventRegistrationPayload {
  eventTitle: string;
  eventDate: string;
  participantName: string;
  usn: string;
  college: string;
  email: string;
}

export interface AdminFacilityPayload {
  id: string;
  slug: string;
  name: string;
  category: string;
  building: string;
  floor: string;
  hours: string;
  status: FacilityStatus;
  description: string;
  services: string[];
  accessibility: string[];
  occupancy: string;
  contact: string;
}
