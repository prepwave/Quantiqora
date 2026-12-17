import bundledDb from "../../data/db.json";
import type { Resource, SubjectItem } from "@/data/resources";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  type: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ServerDatabase {
  subjects: SubjectItem[];
  resources: Resource[];
  messages?: ContactMessage[];
}

const initialDb: ServerDatabase = {
  subjects: Array.isArray(bundledDb.subjects)
    ? (bundledDb.subjects as SubjectItem[])
    : [],
  resources: Array.isArray(bundledDb.resources)
    ? (bundledDb.resources as Resource[])
    : [],
  messages: [],
};

// In-memory store for edge/serverless runtimes where filesystem is read-only
let memoryDb: ServerDatabase = {
  subjects: [...initialDb.subjects],
  resources: [...initialDb.resources],
  messages: [],
};

export async function readServerDb(): Promise<ServerDatabase> {
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const dbPath = path.join(process.cwd(), "data", "db.json");
    const raw = await fs.readFile(dbPath, "utf8");
    const parsed = JSON.parse(raw) as Partial<ServerDatabase>;
    return {
      subjects: Array.isArray(parsed.subjects)
        ? parsed.subjects
        : memoryDb.subjects,
      resources: Array.isArray(parsed.resources)
        ? parsed.resources
        : memoryDb.resources,
      messages: Array.isArray(parsed.messages)
        ? parsed.messages
        : memoryDb.messages ?? [],
    };
  } catch {
    return memoryDb;
  }
}

export async function writeServerDb(db: ServerDatabase): Promise<void> {
  memoryDb = db;
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const dbPath = path.join(process.cwd(), "data", "db.json");
    await fs.mkdir(path.dirname(dbPath), { recursive: true });
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Filesystem is read-only on Cloudflare Workers; keep updated in memory
  }
}
