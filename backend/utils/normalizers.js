import {
  announcementSchema,
  courseSchema,
  facilitySchema,
  supportMessageSchema,
} from "./schemas.js";

export function normalizeAnnouncement(announcement) {
  return announcementSchema.parse({
    ...announcement,
    id: announcement.id ?? announcement._id.toString(),
  });
}

export function normalizeCourse(course) {
  return courseSchema.parse({
    ...course,
    id: course.id ?? course._id.toString(),
  });
}

export function normalizeFacility(facility) {
  return facilitySchema.parse({
    ...facility,
    id: facility.id ?? facility._id.toString(),
  });
}

export function normalizeSupportMessage(message) {
  return supportMessageSchema.parse({
    ...message,
    id: message.id ?? message._id.toString(),
    createdAt:
      message.createdAt instanceof Date
        ? message.createdAt.toISOString()
        : typeof message.createdAt === "string"
          ? message.createdAt
          : new Date().toISOString(),
  });
}

export function normalizePublicListItem(item) {
  return {
    ...item,
    id: item.id ?? item._id.toString(),
  };
}
