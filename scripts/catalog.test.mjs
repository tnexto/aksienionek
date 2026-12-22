import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  labels,
  photos,
  people,
  events,
  questions,
  sources,
  categories,
  places,
} from "../src/catalog.ts";
import redacted from "../src/redacted.json" with { type: "json" };
import "./photos.mjs";
import sharp from "sharp";
test("27 approved images and previews, complete category coverage", async () => {
  assert.equal(photos.length, 27);
  assert.equal(new Set(redacted).size, 18);
  assert.ok([2, 17, 18, 20, 22, 23, 26, 27].every((n) => redacted.includes(n)));
  assert.equal(people.find((p) => p.id === "genrik").born, undefined);
  assert.equal(events.find((e) => e[2].includes(27))[0], "1951");
  assert.deepEqual(
    Object.values(categories)
      .flat()
      .sort((a, b) => a - b),
    Array.from({ length: 27 }, (_, i) => i + 1),
  );
  for (const n of photos.keys()) {
    for (const ext of ["jpg", "webp"]) {
      const meta = await sharp(
        readFileSync("public/photos/" + (n + 1) + "." + ext),
      ).metadata();
      assert.ok(meta.width >= 350 && meta.height >= 350);
      assert.equal(meta.exif, undefined);
    }
  }
});
test("all labels have three translations", () => {
  for (const item of [
    ...Object.values(labels),
    ...photos,
    ...people.map((p) => p.info),
    ...events.map((e) => e[1]),
    ...questions.flatMap((q) => [q.text, q.ask, q.title]),
  ]) {
    for (const lang of ["ru", "pl", "uk"]) assert.ok(item[lang]?.trim());
  }
});
test("evidence references and branch identities", () => {
  assert.equal(new Set(people.map((p) => p.id)).size, people.length);
  for (const x of [
    ...people,
    ...questions,
    ...places,
    ...events.map((e) => ({ docs: e[2], refs: e[3] })),
  ]) {
    for (const n of x.docs) assert.ok(photos[n - 1]);
    for (const n of x.refs ?? [])
      assert.equal(new URL(sources[n][1]).protocol, "https:");
  }
  assert.deepEqual(
    people.filter((p) => p.branch === 1).map((p) => p.id),
    ["father-jan", "jan"],
  );
  assert.equal(people.filter((p) => p.name === "Antoni").length, 2);
});
