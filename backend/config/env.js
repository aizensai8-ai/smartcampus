import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(backendRoot, ".env") });

export const DATA_FILE = path.join(backendRoot, "data.json");
export const PORT = Number(process.env.PORT ?? 4000);
export const JWT_SECRET = process.env.JWT_SECRET ?? "d-kaido-dev-secret";
export const MONGODB_URI = process.env.MONGODB_URI;
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? "jinkazamaxui@gmail.com").toLowerCase();

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing. Add it to your .env file.");
}
