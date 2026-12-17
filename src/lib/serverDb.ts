import { promises as fs } from "fs";
import path from "path";
import {
  RESOURCES,
  SUBJECTS,
  type Resource,
  type SubjectItem,
} from "@/data/resources";

interface ServerDatabase {
  subjects: SubjectItem[];
  resources: Resource[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export async function readServerDb(): Promise<ServerDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<ServerDatabase>;
    return {
      subjects: Array.isArray(parsed.subjects) ? parsed.subjects : SUBJECTS,
      resources: Array.isArray(parsed.resources) ? parsed.resources : RESOURCES,
    };
  } catch {
    return {
      subjects: [...SUBJECTS],
      resources: [...RESOURCES],
    };
  }
}

export async function writeServerDb(db: ServerDatabase): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}
