import { field } from "./field.mjs";

// Pair grains from the same direction and radius so each outline survives
// its morph. Sorting three dense fields belongs off the UI thread.
function ordered(index: number) {
  const data = field(index);
  const count = data.length / 5;
  const ids = Array.from({ length: count }, (_, i) => i);
  const angle = ids.map((i) => Math.atan2(data[5 * i + 1], data[5 * i]));
  const radius = ids.map((i) => data[5 * i] ** 2 + data[5 * i + 1] ** 2);
  ids.sort((a, b) => angle[a] - angle[b]);
  const points = new Float32Array(data.length);
  for (let start = 0; start < count; start += 800) {
    const sector = ids
      .slice(start, start + 800)
      .sort((a, b) => radius[a] - radius[b]);
    sector.forEach((id, j) =>
      points.set(data.subarray(id * 5, id * 5 + 5), (start + j) * 5),
    );
  }
  return points;
}
for (let index = 0; index < 3; index++) {
  const points = ordered(index);
  self.postMessage(points, { transfer: [points.buffer] });
}
