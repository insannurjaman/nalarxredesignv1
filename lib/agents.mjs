// Each role has a separate silhouette, expression and accessory.
const { abs, hypot, max, min, sqrt, sin, cos } = Math;
function rect(x, y, w, h, r) {
  const a = abs(x) - w + r,
    b = abs(y) - h + r;
  return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r;
}
function shape(i, x, y) {
  const u = abs(x);
  const ring = (a, b, r) => hypot(x - a, y - b) < r;
  let face = rect(x, y - 12, 211, 166, 119),
    eye = rect(u - 68, y - 17, 21, 45, 21),
    rim = false;
  switch (i) {
    case 0: // Sales, headset and boom mic
      if (
        ring(52, 144, 24) ||
        (x > 55 && y > 47 && abs(hypot(x - 65, y - 10) - 136) < 10)
      )
        return [120, 0.99];
      if (rect(u - 227, y - 14, 36, 82, 30) < 0) return [10, 0.8];
      if (abs(hypot(x, (y + 4) * 1.12) - 229) < 10 && y < 0) return [0, 0.94];
      break;
    case 1: // Pricing, cut corners and analytical lens
      face = max(u - 218, abs(y) - 154, u + abs(y) - 293);
      if (
        abs(hypot(x - 70, y) - 79) < 11 ||
        (x > 120 && x < 199 && abs(y - x + 65) < 12)
      )
        return [121, 0.98];
      eye = min(rect(x + 72, y, 22, 41, 19), hypot(x - 70, y) - 30);
      break;
    case 2: // Marketing, broadcast arcs and happy eyes
      face = hypot(x, y * 1.08) - 202;
      if (u > 176 && abs(y + 12) < 98 && abs(hypot(u - 142, y + 12) - 119) < 12)
        return [0, 0.88];
      eye = max(abs(hypot(u - 76, y - 26) - 40) - 13, y - 34);
      break;
    case 3: // Collections, alarm bells
      face = hypot(x, y - 22) - 191;
      if (
        y < -105 &&
        rect(
          (u - 156) * 0.8 + (y + 149) * 0.6,
          (y + 149) * 0.8 - (u - 156) * 0.6,
          67,
          30,
          29,
        ) < 0
      )
        return [0, 0.9];
      if ((u < 11 && y < 0 && y > -205) || ring(0, -211, 25)) return [0, 0.96];
      eye = rect(u - 69, y - 27, 22, 41, 20);
      break;
    case 4: // Accounting, square glasses
      face = rect(x, y, 222, 165, 55);
      if (
        abs(rect(u - 90, y + 6, 73, 69, 26)) < 9 ||
        (u < 22 && abs(y + 10) < 9)
      )
        return [124, 1];
      eye = rect(u - 89, y + 4, 16, 31, 14);
      break;
    case 5: // Delivery, winged helmet
      face = rect(x, y - 21, 196, 154, 100);
      if (y < -58 && y > -190 && u < sqrt(max(0, 210 ** 2 - (y + 26) ** 2)))
        return [92, 0.68];
      if (rect(x, y + 56, 229, 16, 13) < 0) return [120, 1];
      if (u > 181 && u < 277 && abs(y + u * 0.45 - 104) < 22) return [0, 0.82];
      eye = rect(u - 65, y - 44, 21, 34, 18);
      break;
    case 6: // Field, compass pin
      face = min(hypot(x, y + 49) - 180, max(-y, u + (y - 232) * 0.718));
      eye = hypot(u - 64, y + 42) - 27;
      break;
    case 7: // Reporting, rising bars
      face = rect(x, y - 43, 210, 143, 82);
      if (
        y < -94 &&
        u < 139 &&
        abs(x - Math.round(x / 96) * 96) < 28 &&
        y < 0 &&
        y > -173 - Math.round(x / 96) * 52
      )
        return [0, 0.86];
      eye = rect(u - 74, y - 43, 19, 39, 18);
      break;
    case 8: // Inventory, folded box
      face = max(u - 193, abs(y) + u * 0.34 - 230);
      if (
        face < 0 &&
        (abs(y + 150 - u * 0.34) < 9 ||
          abs(y + u * 0.34 + 85) < 9 ||
          (u < 8 && y < -147))
      )
        return [105, 0.98];
      eye = rect(u - 73, y - 32, 19, 45, 12);
      break;
    case 9: // Procurement, two price-tag tabs
      face = rect(x, y - 27, 218, 153, 55);
      if (y < -125 && u < 181 && u > 44 && y > -236 + abs(u - 112) * 0.76) {
        if (hypot(u - 112, y + 182) < 14) return;
        return [0, 0.78];
      }
      eye = rect(u - 78, y - 22, 38, 21, 20);
      break;
    case 10: // Payroll, layered ledger
      face = rect(x, y + 16, 211, 142, 58);
      if (
        (y > 132 && abs(y - 159) < 13 && u < 174) ||
        (y > 191 && y < 214 && u < 127)
      )
        return [0, 0.85];
      eye = rect(u - 74, y + 18, 22, 45, 17);
      break;
    default: // Recruiting, twin feelers
      face = rect(x, y - 26, 193, 162, 148);
      if (
        hypot(u - 138, y + 189) < 31 ||
        (y < -92 && y > -187 && abs(u + y * 0.73) < 12)
      )
        return [0, 0.94];
      eye = max(abs(hypot(u - 71, y - 36) - 38) - 14, y - 37);
  }
  if (face > 0) return;
  if (eye < 0) {
    if ([1, 4, 8, 9].includes(i)) return [114, 0.99];
    return;
  }
  const z = sqrt(min(1, -face / 151)) * 125 - 34;
  rim = face > -10;
  const visor = rect(
    x,
    y - (i === 6 ? -45 : i === 10 ? -16 : 22),
    i === 6 ? 146 : 161,
    87,
    74,
  );
  const open = [1, 4, 8, 9].includes(i);
  return [
    z,
    rim
      ? 0.94
      : visor < 0 && !open
        ? 0.82
        : 0.12 +
          0.37 * (1 - z / 100) +
          0.17 * sin(0.016 * x + 0.014 * y) +
          0.3 * (eye < 10 && !open),
  ];
}
export function agentField(i) {
  let seed = 1841;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const data = new Float32Array(60000 * 5);
  const angle = [
    -0.12, 0.09, -0.18, 0.12, 0, -0.14, 0.1, -0.06, 0.09, -0.07, 0, 0.14,
  ][i];
  const c = cos(angle),
    s = sin(angle);
  let k = 0;
  while (k < data.length) {
    const x = rand() * 580 - 290,
      y = rand() * 540 - 270;
    const point = shape(i, x, y);
    if (!point || rand() > point[1] + 0.05) continue;
    const mist = rand() ** 8,
      spread = 1 + mist * 146;
    data[k++] = (x * c - y * s + (rand() - 0.5) * spread) / 300;
    data[k++] = (x * s + y * c + (rand() - 0.5) * spread) / 300;
    data[k++] = (point[0] + (rand() - 0.5) * (12 + mist * 150)) / 300;
    data[k++] = (0.39 + 0.54 * rand()) * (1 - 0.44 * mist);
    data[k++] = 1.02 + 1.28 * rand() + mist * 0.6;
  }
  return data;
}
