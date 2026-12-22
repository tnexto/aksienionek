import { feature, mergeArcs } from "topojson-client";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { bounds, mapPosition } from "../src/map.ts";
const world = JSON.parse(
  readFileSync("node_modules/world-atlas/countries-50m.json", "utf8"),
);
// world-atlas 2.0.2 puts Crimea in a separate polygon of Russia. Join it to
// Ukraine at the topology level so the common edge cannot become a border.
const countries = world.objects.countries;
const ukraine = countries.geometries.find((g) => g.id === "804");
const russia = countries.geometries.find((g) => g.id === "643");
const crimea = russia.arcs.filter((arcs) => {
  const [ring] = feature(world, { type: "Polygon", arcs }).geometry.coordinates;
  return ring.every(([x, y]) => x > 32 && x < 37 && y > 44 && y < 46.5);
});
assert.equal(
  crimea.length,
  1,
  "Review the Crimean coastline after an atlas update",
);
const merged = mergeArcs(world, [
  ukraine,
  { type: "Polygon", arcs: crimea[0] },
]);
assert.equal(merged.arcs.length, ukraine.arcs.length, "Detached peninsula");
russia.arcs = russia.arcs.filter((arcs) => arcs !== crimea[0]);
ukraine.arcs = merged.arcs;

const { features } = feature(world, countries);
const { west, east, north, south } = bounds;
const width = (east - west) * 24;
const height = (north - south) * 39;
const project = ([lon, lat]) => {
  const { x, y } = mapPosition(lon, lat);
  return [x * width, y * height].map((a) => Math.round(a * 10) / 10);
};
const shapes = [];
for (const { geometry, id } of features) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  const paths = polygons
    .filter((p) =>
      p[0].some(
        ([x, y]) =>
          x > west - 1 && x < east + 1 && y > south - 1 && y < north + 1,
      ),
    )
    .map((p) => p.map((r) => "M" + r.map(project).join("L") + "Z").join(""));
  if (paths.length)
    shapes.push(
      '<path fill="' +
        (["616", "112", "804"].includes(id) ? "#e5e9d8" : "#f6f3ea") +
        '" d="' +
        paths.join("") +
        '"/>',
    );
}
writeFileSync(
  "public/places.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="#d2e5e3"/><g stroke="#b0b9a2" stroke-width=".8" fill-rule="evenodd">` +
    shapes.join("") +
    "</g></svg>",
);
