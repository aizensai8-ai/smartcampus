import { promises as fs } from "node:fs";
import { DATA_FILE } from "../config/env.js";
import { Announcement } from "../models/announcement.js";
import { Course } from "../models/course.js";
import { Facility } from "../models/facility.js";
import { SupportMessage } from "../models/support-message.js";

async function syncCollection(Model, items) {
  if (!Array.isArray(items) || items.length === 0) {
    return;
  }

  const ids = items.map((item) => item.id);
  await Model.bulkWrite(
    items.map((item) => ({
      updateOne: {
        filter: { id: item.id },
        update: { $set: item },
        upsert: true,
      },
    })),
  );
  await Model.deleteMany({ id: { $nin: ids } });
}

export async function seedCampusDataIfNeeded() {
  const content = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(content);

  await syncCollection(Announcement, parsed.announcements);
  await syncCollection(Course, parsed.courses);
  await syncCollection(Facility, parsed.facilities);
  await syncCollection(SupportMessage, parsed.supportMessages);
}
