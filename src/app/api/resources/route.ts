import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { readServerDb, writeServerDb } from "@/lib/serverDb";
import type { Resource } from "@/data/resources";

export async function GET() {
  const db = await readServerDb();
  return NextResponse.json({ resources: db.resources });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const resource = (await request.json()) as Resource;
    if (!resource.title || !resource.subject) {
      return NextResponse.json(
        { error: "Resource title and subject are required." },
        { status: 400 }
      );
    }

    const db = await readServerDb();
    db.resources = [resource, ...db.resources];
    await writeServerDb(db);

    return NextResponse.json({ resource, resources: db.resources });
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
    return NextResponse.json({ error: "Missing resource id" }, { status: 400 });
  }

  const db = await readServerDb();
  db.resources = db.resources.filter((r) => r.id !== id);
  await writeServerDb(db);

  return NextResponse.json({ resources: db.resources });
}
