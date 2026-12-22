import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import approved from "./approved.json" with { type: "json" };

// This public repository never processes source photographs. Accept only the
// reviewed JPEGs and WebPs, including when a file is replaced under its old name.
const publicDir = new URL("../public/", import.meta.url);
const photos = new URL("photos/", publicDir);
assert.deepEqual(readdirSync(publicDir).sort(), [
  "lake.webp",
  "photos",
  "places.svg",
  "tree.svg",
]);
const expected = Array.from({ length: 27 }, (_, i) => [
  i + 1 + ".jpg",
  i + 1 + ".webp",
])
  .flat()
  .sort();
assert.deepEqual(Object.keys(approved).sort(), expected);
assert.deepEqual(readdirSync(photos).sort(), expected);
for (const name of expected) {
  const data = readFileSync(new URL(name, photos));
  assert.equal(
    createHash("sha256").update(data).digest("hex"),
    approved[name],
    "Unreviewed photo: " + name,
  );
}
console.log("Verified 27 public JPEGs and 27 previews.");
