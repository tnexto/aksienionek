// Original pen landscape. Deterministic strokes keep the illustration reproducible.
import { writeFileSync } from "node:fs";
import sharp from "sharp";
let seed = 3489;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let s = "";
const path = (d, fill = "none", w = 0.8, op = 1, ink = "#2e5042") =>
  (s +=
    '<path d="' +
    d +
    '" stroke="' +
    ink +
    '" fill="' +
    fill +
    '" stroke-width="' +
    w +
    '" opacity="' +
    op +
    '"/>');
const line = (x, y, a, b, w = 0.7, o = 1) =>
  path("M" + x + " " + y + "L" + a + " " + b, "none", w, o);
const lake = "#eef0e5",
  paper = "#faf8f0",
  dark = "#496352";
function pine(x, y, h, o) {
  line(x, y, x, y - h, h * 0.016, o);
  for (let j = 0; j < h * 1.6; j++) {
    const z = rand() * 0.92;
    let w = (0.3 + rand()) * h * 0.16 * z * (rand() > 0.5 ? 1 : -1);
    let yp = y - h + z * h;
    line(x, yp, x + w, yp + rand() * h * 0.075, 0.3 + rand() * 0.65, o * 0.9);
  }
}
for (let j = 0; j < 20; j++) {
  let x = 100 + rand() * 520,
    y = 32 + rand() * 63;
  for (let k = 0; k < 8; k++)
    line(x + rand() * 20, y + k * 1.6, x + rand() * 68, y + k * 1.6, 0.5, 0.16);
}
for (let i = 0; i < 500; i++) {
  const x = rand() * 720;
  pine(x, 143, 12 + 9 * Math.sin(x / 47) + rand() * 17, 0.25);
}
path("M0 148 Q290 131 530 139 L720 127 V200 H0Z", lake, 0.7, 0.7);
for (let i = 0; i < 470; i++) {
  const x = rand() * 720,
    y = 143 + rand() * 55;
  line(x, y, x + 2 + rand() * 45, y, 0.3 + rand() * 0.5, 0.1 + rand() * 0.37);
}
for (let i = 0; i < 180; i++) {
  const x = rand() * 480 + 120;
  pine(x, 140, 11 + Math.abs(370 - x) * 0.12 + rand() * 22, 0.55);
}
function house(x, y, w, h) {
  path(
    "M" +
      x +
      " " +
      y +
      "v-" +
      h +
      "l" +
      w * 0.23 +
      " -" +
      h * 0.86 +
      "h" +
      w * 0.68 +
      "l" +
      w * 0.21 +
      " " +
      h * 0.88 +
      "H" +
      x +
      "v" +
      h +
      "h" +
      w +
      "v-" +
      h,
    paper,
  );
  for (let i = 1; i < h; i += 1.8) line(x, y - i, x + w, y - i, 0.6, 0.75);
  for (let i = 1; i < w * 0.67; i += 1.7)
    line(x + w * 0.23 + i, y - h * 1.84, x + w * 0.44 + i, y - h, 0.7, 0.9);
  for (let k = 1; k <= 3; k++)
    path(
      "M" +
        (x + w * 0.21 * k) +
        " " +
        (y - h * 0.8) +
        "v" +
        h * 0.5 +
        "h3v-" +
        h * 0.5 +
        "z",
      dark,
    );
}
house(240, 139, 47, 14);
house(295, 138, 28, 11);
house(409, 137, 37, 12);
path("M326 135V96L360 67L386 93L430 96L409 75L360 67V135Z", paper);
for (let i = 0; i < 48; i += 2)
  line(360 + i, 68 + i / 6, 385 + i, 94 + i / 10, 0.9, 0.9);
path("M327 134V90L360 65L388 94V135Z", paper);
for (let i = 0; i < 15; i++) line(356 - i, 68 + i, 356 + i, 68 + i, 0.5, 0.65);
function windowArch(x, y, w, h) {
  path(
    "M" +
      x +
      " " +
      y +
      "v-" +
      h +
      "q" +
      w / 2 +
      " -" +
      w +
      " " +
      w +
      " 0v" +
      h +
      "Z",
    dark,
  );
  line(x + w / 2, y - h - w / 2, x + w / 2, y, 0.6);
}
for (let x = 348; x < 370; x += 9) windowArch(x, 116, 4, 16);
windowArch(354, 135, 10, 10);
for (let x of [324, 373]) {
  path("M" + x + " 135V61l9 -38 9 38v74z", paper);
  for (let i = 1; i < 17; i += 1.7) line(x + i, 61, x + 9, 24, 1, 0.95);
  for (let y = 62; y < 134; y += 2) line(x + 13, y, x + 18, y, 0.7, 0.9);
  line(x + 9, 16, x + 9, 31, 1);
  line(x + 6, 20, x + 12, 20);
  for (let k of [62, 81, 84, 119]) line(x - 1, k, x + 19, k, 1);
  windowArch(x + 5, 78, 5, 9);
  windowArch(x + 5, 111, 5, 15);
}
for (let i = 0; i < 130; i++) {
  let x = 149 + rand() * 395;
  pine(x, 142, 5 + rand() * 13, 0.8);
}
for (let j = 0; j < 6; j++) {
  let x = 100 + rand() * 190,
    y = 28 + rand() * 40;
  path("M" + x + " " + y + "q5 -2 8 3q4 -7 10 -6", "none", 1.2, 0.83);
}
for (let i = 0; i < 100; i++) {
  let x = 450 + rand() * 250;
  pine(x, 150 + rand() * 20, 10 + (x - 435) * rand() * 0.53, 0.9);
}
for (let [x, h] of [
  [511, 85],
  [552, 129],
  [592, 151],
  [607, 132],
  [646, 87],
  [153, 54],
  [174, 75],
  [132, 62],
  [218, 41],
])
  pine(x, x > 300 ? 168 : 149, h, 1);
for (let i = 0; i < 170; i++) {
  let x = 400 + rand() * 300;
  line(
    x,
    170 + Math.sin(x / 53) * 6 + rand() * 11,
    x + rand() * 46,
    176 + rand() * 13,
    0.7,
    0.6,
  );
}
await sharp(
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="400" viewBox="0 0 720 200">' +
      s +
      "</svg>",
  ),
)
  .webp({ quality: 91 })
  .toFile("public/lake.webp");
