import cors from "cors";
import express from "express";
import dns from "node:dns";
import mongoose from "mongoose";
import { MONGODB_URI, PORT } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import storeRoutes from "./routes/store.js";
import { seedCampusDataIfNeeded } from "./utils/seed-campus-data.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", storeRoutes);

async function start() {
  await mongoose.connect(MONGODB_URI);
  await seedCampusDataIfNeeded();
  app.listen(PORT, () => {
    console.log(`SM-CAMPUS API running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start SM-CAMPUS API", error);
  process.exit(1);
});
