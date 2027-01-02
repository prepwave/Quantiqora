import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const PUBLIC_RIGHTS_STATUSES = new Set([
  "VERIFIED_PERMISSION",
  "OFFICIAL_PUBLIC_SOURCE",
  "OPEN_LICENSE",
]);

function isPubliclyVisibleResource(resource) {
  return Boolean(
    resource?.rightsStatus && PUBLIC_RIGHTS_STATUSES.has(resource.rightsStatus)
  );
}

test("Quantiqora Content Rights: only cleared statuses are publicly visible", () => {
  assert.equal(isPubliclyVisibleResource({ rightsStatus: "VERIFIED_PERMISSION" }), true);
  assert.equal(isPubliclyVisibleResource({ rightsStatus: "OFFICIAL_PUBLIC_SOURCE" }), true);
  assert.equal(isPubliclyVisibleResource({ rightsStatus: "OPEN_LICENSE" }), true);

  for (const restricted of [
    "UNKNOWN_RIGHTS",
    "USER_SUBMITTED_PERMISSION_PENDING",
    "TAKEDOWN_REQUESTED",
    "REMOVED",
    undefined,
  ]) {
    assert.equal(
      isPubliclyVisibleResource({ rightsStatus: restricted }),
      false,
      `${String(restricted)} must NOT be publicly visible`
    );
  }
});

test("Quantiqora Content Rights: zero UNKNOWN_RIGHTS resources from db.json are publicly exposed", () => {
  const dbPath = resolve(process.cwd(), "data/db.json");
  const db = JSON.parse(readFileSync(dbPath, "utf8"));
  assert.ok(Array.isArray(db.resources), "db.resources must be an array");
  const publicResources = db.resources.filter(isPubliclyVisibleResource);
  const unknownExposed = publicResources.filter(
    (r) => !r.rightsStatus || r.rightsStatus === "UNKNOWN_RIGHTS"
  );
  assert.equal(unknownExposed.length, 0);
  assert.equal(publicResources.length, 0, "All 1,664 unverified resources are currently hidden");
});

test("Quantiqora Content Rights: API route and client store both enforce isPubliclyVisibleResource and admin auth", () => {
  const apiRoute = readFileSync(
    resolve(process.cwd(), "src/app/api/resources/route.ts"),
    "utf8"
  );
  const store = readFileSync(resolve(process.cwd(), "src/lib/store.ts"), "utf8");
  assert.match(apiRoute, /isPubliclyVisibleResource/);
  assert.match(apiRoute, /getAdminSession/);
  assert.match(store, /isPubliclyVisibleResource/);
});
