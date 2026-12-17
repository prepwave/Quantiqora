import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { readServerDb, writeServerDb } from "@/lib/serverDb";
import type { SubjectItem } from "@/data/resources";

export async function GET() {
  const db = await readServerDb();
  return NextResponse.json({ subjects: db.subjects });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const subject = (await request.json()) as SubjectItem;
    if (!subject.name || !subject.code) {
      return NextResponse.json(
        { error: "Subject name and code are required." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    db.subjects = [subject, ...db.subjects];
    await writeServerDb(db);

    return NextResponse.json({ subject, subjects: db.subjects });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing subject id" }, { status: 400 });
  }

  const db = await readServerDb();
  db.subjects = db.subjects.filter((s) => s.id !== id);
  await writeServerDb(db);

  return NextResponse.json({ subjects: db.subjects });
}
