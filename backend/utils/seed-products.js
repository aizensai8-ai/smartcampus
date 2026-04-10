import { promises as fs } from "node:fs";
import { DATA_FILE } from "../config/env.js";
import { Announcement } from "../models/announcement.js";
import { Doctor } from "../models/doctor.js";

export async function seedHospitalDataIfNeeded() {
  const content = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(content);

  if (Array.isArray(parsed.providers) && parsed.providers.length > 0) {
    const nextProviderIds = parsed.providers.map((provider) => provider.id);
    await Doctor.bulkWrite(
      parsed.providers.map((provider) => ({
        updateOne: {
          filter: { id: provider.id },
          update: { $set: provider },
          upsert: true,
        },
      })),
    );
    await Doctor.deleteMany({ id: { $nin: nextProviderIds } });
  }

  if (Array.isArray(parsed.announcements) && parsed.announcements.length > 0) {
    const nextIds = parsed.announcements.map((announcement) => announcement.id);
    await Announcement.bulkWrite(
      parsed.announcements.map((announcement) => ({
        updateOne: {
          filter: { id: announcement.id },
          update: { $set: announcement },
          upsert: true,
        },
      })),
    );
    await Announcement.deleteMany({ id: { $nin: nextIds } });
  }
}
