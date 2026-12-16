// Coordinates are in a 700 x 620 drawing space. Each product is a relief
// with a distinct depth profile, sampled into the same number of ink grains.
const { sqrt, sin, cos, abs, min, max, hypot, PI } = Math;
function box(x, y, w, h, r) {
  const a = abs(x) - w + r,
    b = abs(y) - h + r;
  return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r;
}
// Curved ridges in each hemisphere, specified as cubic Bezier strokes.
const folds = [
  [0, -149, 12, -238, 110, -237, 110, -151, 110, -97, 59, -117, 59, -62],
  [115, -155, 166, -186, 222, -131, 190, -70, 171, -30, 127, -61, 109, -8],
  [
    25, 22, 50, 57, 112, 66, 146, 8, 177, -45, 231, -19, 222, 34, 217, 71, 193,
    83, 163, 86,
  ],
  [182, 87, 190, 132, 158, 159, 116, 147, 70, 135, 81, 102, 25, 122],
  [25, 130, 4, 216, 134, 227, 132, 150],
  [
    0, -148, -4, -105, 12, -89, 12, -62, 12, -25, -2, -12, 4, 18, 9, 57, -3, 78,
    10, 131,
  ],
  [65, -121, 91, -60, 90, -24, 43, 0],
  [97, 66, 60, 78, 63, 103, 22, 122],
];
const paths = [];
for (const stroke of folds) {
  for (let k = 0; k + 7 < stroke.length; k += 6) {
    for (let j = 0; j <= 18; j++) {
      let t = j / 18,
        s = 1 - t;
      const at = (i) =>
        stroke[k + i] * s ** 3 +
        3 * stroke[k + i + 2] * t * s * s +
        3 * stroke[k + i + 4] * t * t * s +
        stroke[k + i + 6] * t ** 3;
      paths.push([at(0), at(1)]);
    }
  }
}
// Cache distances once. A lookup keeps the particle loop independent of path length.
let ridge;
function cortex() {
  const grid = new Float32Array(300 * 520).fill(1e5);
  for (const [x, y] of paths) {
    for (let j = max(0, Math.floor(y + 210)); j < min(520, y + 311); j++)
      for (let i = max(0, Math.floor(x - 50)); i < min(300, x + 51); i++) {
        const k = j * 300 + i;
        grid[k] = min(grid[k], (x - i) ** 2 + (y + 260 - j) ** 2);
      }
  }
  return grid;
}
function brain(x, y) {
  ridge ??= cortex();
  const u = abs(x) - 39,
    v = y + 8;
  if (u < -33 || u > 276 || abs(v) > 259) return;
  const d = sqrt(
    ridge[Math.round(v + 260) * 300 + Math.round(max(0, u))] + min(0, u) ** 2,
  );
  if (d > 34) return;
  const h = sqrt(1 - (d / 34) ** 2);
  const slope =
    sqrt(ridge[Math.round(v + 255) * 300 + Math.round(max(0, u - 4))]) - d;
  const dome = sqrt(max(0, 1 - (x / 315) ** 2 - (y / 310) ** 2));
  return [
    136 * dome + 52 * h - 94,
    0.025 +
      1.35 * (1 - h) -
      0.048 * slope +
      0.09 * (1 - dome) +
      (0.055 * y) / 245,
  ];
}
function worker(x, y) {
  const head = box(x, y - 23, 235, 183, 117);
  const visor = box(x + 25, y - 20, 182, 107, 87);
  const ear = box(abs(x) - 242, y - 27, 45, 84, 40);
  const eye = box(abs(x + 25) - 70, y - 18, 20, 41, 19);
  const ball = hypot(x, y + 239);
  if (ball < 33) return [sqrt(33 ** 2 - ball ** 2), 0.41 + (0.4 * ball) / 33];
  if (abs(x) < 9 && y < 0 && y > -225 && head > 0) return [0, 0.9];
  if (ear <= 0 && (x > 203 || head > 0))
    return [
      sqrt(-ear * 180) - 38,
      abs(ear) < 8 || abs(x - 249) < 6
        ? 0.89
        : 0.18 + (0.35 * (abs(x) - 202)) / 80,
    ];
  if (head > 0) return;
  const z =
    sqrt(max(0, 1 - ((x + 20) / 270) ** 2 - ((y - 23) / 255) ** 2)) * 159 - 54;
  if (visor < 0) {
    if (eye < 0) return;
    return [
      z + 10,
      0.84 + 0.16 * sin(0.014 * x + 0.012 * y) + 0.18 * (visor > -9),
    ];
  }
  return [
    z,
    0.055 +
      0.75 * Math.exp(head / 18) +
      0.09 * (1 + y / 180) +
      0.13 * (x / 235) +
      0.33 * Math.exp(-visor / 5),
  ];
}
function vault(x, y) {
  const u = abs(x);
  const edge = max(
    u - 227,
    -y - 251 + 0.49 * u - 0.00085 * u * u,
    y - 265 + 0.52 * u + 0.00000155 * u ** 3,
  );
  const arc = 227 ** 2;
  if (edge > 0 || y > 45 + sqrt(max(0, arc - x * x))) return;
  const z = 78 - 95 * (u / 227) ** 1.65 - 33 * (y / 260) ** 2;
  const user = min(
    hypot(x, y + 63) - 65,
    box(x, y - 71, 113, 54, 53) + max(0, y - 96) * 2,
  );
  if (user < 0) return [z + 26, 0.72 + 0.18 * cos(x * 0.025)];
  if (edge > -22) return [z + 15, 0.72 + 0.18 * sin(y * 0.03)];
  if (edge > -37 || user < 13) return;
  if (edge > -44) return [z + 8, 0.67];
  return [z, 0.01 + 0.1 * (1 + x / 227) + (0.16 * (y + 210)) / 460];
}
// Feature illustrations. The translucent faces share a beveled rim and
// raised ink details, with an independent depth sample for each particle.
function relief(edge, x, y, detail) {
  if (edge > 0) return;
  const z = sqrt(min(1, -edge / 65)) * 72;
  if (detail) return [z + 28, 0.97];
  return [
    z,
    edge > -13 ? 0.88 : 0.035 + 0.11 * (1 + x / 255) + 0.075 * (1 + y / 210),
  ];
}
function chat(x, y) {
  const bubble = box(x, y + 25, 234, 164, 108);
  const tip = max(y - 210, -x - 141, x + 25 + (y - 117) * 1.17, 115 - y);
  const dots = hypot(min(abs(x), abs(abs(x) - 94)), y + 22) < 30;
  return relief(min(bubble, tip), x, y, dots);
}
function dashboard(x, y) {
  const frame = box(x, y, 251, 176, 39);
  const bars = [80, 142, 102, 195].some(
    (h, i) => box(x + 144 - 96 * i, y - 117 + h / 2, 31, h / 2, 10) < 0,
  );
  return relief(
    frame,
    x,
    y,
    bars ||
      abs(y + 112) < 6 ||
      (y < -120 && hypot(min(abs(x + 191), abs(x + 156)), y + 144) < 9),
  );
}
function documentSheet(x, y) {
  const cut = x - y - 278;
  const edge = max(box(x, y, 174, 220, 28), cut);
  const fold = x > 67 && y < -113;
  const lines = [-62, 0, 62, 124].some(
    (h, i) =>
      box(x + (i === 3 ? 38 : 0), y - h, i === 3 ? 67 : 105, 12, 11) < 0,
  );
  return relief(edge, x, y, fold || lines);
}
function clock(x, y) {
  const r = hypot(x, y),
    theta = Math.atan2(y, x);
  const ticks = r > 169 && r < 190 && abs(sin(theta * 6)) < 0.22;
  const hands =
    box(x, y + 58, 12, 74, 11) < 0 ||
    box(0.83 * x + 0.56 * y - 58, 0.83 * y - 0.56 * x, 67, 13, 12) < 0;
  return relief(r - 223, x, y, ticks || hands || r < 25 || r > 198);
}
function phone(x, y) {
  const frame = box(x, y, 144, 239, 49);
  const bubble = box(x, y - 3, 103, 77, 52);
  return relief(
    frame,
    x,
    y,
    box(x, y + 196, 51, 11, 11) < 0 ||
      box(x, y - 196, 49, 6, 6) < 0 ||
      abs(bubble) < 8 ||
      (abs(x) < 75 &&
        abs(y) < 28 &&
        hypot(min(abs(x), abs(abs(x) - 48)), y) < 12),
  );
}
export function field(index) {
  let seed = 437;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const data = new Float32Array(104000 * 5);
  const model = [
    brain,
    worker,
    vault,
    chat,
    dashboard,
    documentSheet,
    clock,
    phone,
  ][index];
  const angle = [-0.15, -0.16, 0.08, -0.12, 0.08, 0.12, -0.13, 0.14][index],
    c = cos(angle),
    s = sin(angle);
  let k = 0;
  while (k < data.length) {
    const x = (random() - 0.5) * 610,
      y = (random() - 0.5) * 560;
    const sample = model(x, y);
    if (!sample) continue;
    const [z, density] = sample;
    if (random() > density + 0.09) continue;
    const mist = random() ** 7;
    const fuzz = 1.3 + mist * random() * 109;
    data[k++] = (x * c - y * s + (random() - 0.5) * fuzz * 2) / 320;
    data[k++] = (y * c + x * s + (random() - 0.5) * fuzz * 2) / 320;
    data[k++] = (z + (random() - 0.5) * (14 + mist * 200)) / 320;
    data[k++] = (0.3 + 0.57 * random()) * (1 - 0.5 * mist);
    data[k++] = 0.73 + 1.15 * random() + mist * 0.75;
  }
  return data;
}
