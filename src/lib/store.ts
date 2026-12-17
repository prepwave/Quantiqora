"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  RESOURCES,
  SUBJECTS,
  type Resource,
  type SubjectItem,
} from "@/data/resources";

const STORE_EVENT = "quantiqora-store-updated";

let serverResources: Resource[] = RESOURCES;
let serverSubjects: SubjectItem[] = SUBJECTS;
let hasHydrated = false;
let hydrationPromise: Promise<void> | null = null;

function notify() {
  window.dispatchEvent(new Event(STORE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
  };
}

export async function refreshStore(): Promise<void> {
  try {
    const [subRes, resRes] = await Promise.all([
      fetch("/api/subjects", { cache: "no-store" }),
      fetch("/api/resources", { cache: "no-store" }),
    ]);

    if (subRes.ok) {
      const data = (await subRes.json()) as { subjects?: SubjectItem[] };
      if (Array.isArray(data.subjects)) {
        serverSubjects = data.subjects;
      }
    }

    if (resRes.ok) {
      const data = (await resRes.json()) as { resources?: Resource[] };
      if (Array.isArray(data.resources)) {
        serverResources = data.resources;
      }
    }

    hasHydrated = true;
    notify();
  } catch {
    // Keep current state on network failure
  }
}

function ensureHydrated() {
  if (hasHydrated || hydrationPromise) return;
  hydrationPromise = refreshStore().finally(() => {
    hydrationPromise = null;
  });
}

function getResourcesSnapshot(): Resource[] {
  return serverResources;
}

function getResourcesServerSnapshot(): Resource[] {
  return RESOURCES;
}

function getSubjectsSnapshot(): SubjectItem[] {
  return serverSubjects;
}

function getSubjectsServerSnapshot(): SubjectItem[] {
  return SUBJECTS;
}

export function useResources(): Resource[] {
  useEffect(() => {
    ensureHydrated();
  }, []);

  return useSyncExternalStore(
    subscribe,
    getResourcesSnapshot,
    getResourcesServerSnapshot
  );
}

export function useSubjects(): SubjectItem[] {
  useEffect(() => {
    ensureHydrated();
  }, []);

  return useSyncExternalStore(
    subscribe,
    getSubjectsSnapshot,
    getSubjectsServerSnapshot
  );
}

export async function addCustomResource(resource: Resource): Promise<boolean> {
  const res = await fetch("/api/resources", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(resource),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { resources?: Resource[] };
  if (Array.isArray(data.resources)) {
    serverResources = data.resources;
    notify();
  }
  return true;
}

export async function deleteCustomResource(id: string): Promise<boolean> {
  const res = await fetch(`/api/resources?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { resources?: Resource[] };
  if (Array.isArray(data.resources)) {
    serverResources = data.resources;
    notify();
  }
  return true;
}

export async function addCustomSubject(subject: SubjectItem): Promise<boolean> {
  const res = await fetch("/api/subjects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subject),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { subjects?: SubjectItem[] };
  if (Array.isArray(data.subjects)) {
    serverSubjects = data.subjects;
    notify();
  }
  return true;
}

export async function deleteCustomSubject(id: string): Promise<boolean> {
  const res = await fetch(`/api/subjects?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { subjects?: SubjectItem[] };
  if (Array.isArray(data.subjects)) {
    serverSubjects = data.subjects;
    notify();
  }
  return true;
}
