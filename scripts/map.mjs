import { feature } from "topojson-client";
import { readFileSync, writeFileSync } from "node:fs";
const world = JSON.parse(
  readFileSync("node_modules/world-atlas/countries-50m.json", "utf8"),
);
const { features } = feature(world, world.objects.countries);
const project = ([x, y]) =>
  [(x - 11) * 24, (59 - y) * 39].map((a) => Math.round(a * 10) / 10);
const shapes = [];
for (const { geometry, id } of features) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  const paths = polygons
    .filter((p) => p[0].some(([x, y]) => x > 10 && x < 43 && y > 44 && y < 60))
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
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 744 546"><rect width="744" height="546" fill="#d2e5e3"/><g stroke="#b0b9a2" stroke-width=".8" fill-rule="evenodd">' +
    shapes.join("") +
    "</g></svg>",
);
