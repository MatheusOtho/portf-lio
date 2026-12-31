// Project a trefoil tube onto a transparent plate, sorting short filaments by depth.
export function plate(canvas, phase = 0) {
  const ctx = canvas.getContext("2d"),
    { sin, cos, PI } = Math;
  if (!ctx) return;
  let seed = 613;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.clearRect(0, 0, 1000, 1000);
  ctx.save();
  ctx.translate(500, 500);
  ctx.rotate(-0.32);
  for (let j = 0; j < 3600; j++) {
    const t = random() * PI * 2,
      r = 140 + random() * 352;
    ctx.fillStyle = "rgba(81,255,178," + random() ** 4 * 0.85 + ")";
    const size = random() * 2.7;
    ctx.fillRect(r * cos(t), r * sin(t), size, size);
  }
  for (let j = 0; j < 240; j++) {
    ctx.rotate(PI / 120);
    ctx.fillStyle = j % 10 ? "#7affcd45" : "#7affcdad";
    ctx.fillRect(443, 0, j % 10 ? 3 : 12, 1.2);
  }
  ctx.strokeStyle = "#73ffd02b";
  for (const r of [432, 354, 248]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, PI * 2);
    ctx.stroke();
  }
  const rows = [];
  for (let j = 0; j <= 540; j++) {
    const u = (j * PI) / 270,
      a = 2 * u + phase;
    const R = 237 + 103 * cos(3 * u),
      z = 142 * sin(3 * u);
    const line = [];
    for (let k = 0; k <= 100; k++) {
      const v = (2 * PI * k) / 100 + 3 * u;
      const r = R + 82 * cos(v),
        h = z + 82 * sin(v);
      line.push([
        r * cos(a),
        r * sin(a) * 0.93 + h * 0.37,
        h * 0.93 - r * sin(a) * 0.37,
      ]);
    }
    rows.push({ line, z: z * 0.93 - R * sin(a) * 0.37, j });
  }
  const sorted = rows.slice(1).sort((a, b) => a.z - b.z);
  for (const { line, z, j } of sorted) {
    const prev = rows[j - 1].line;
    const light = 0.46 + (0.48 * (z + 260)) / 520;
    for (let k = 0; k < 100; k++) {
      const [x, y, h] = line[k];
      const bright = Math.pow(0.5 + 0.5 * cos(k * 0.26 + j * 0.049), 3);
      const intensity =
        light *
        (0.19 + 0.81 * bright) *
        (0.55 + 0.45 * sin(k * 0.063 + j * 0.035));
      ctx.strokeStyle =
        "rgba(" +
        Math.round(20 + intensity * 195) +
        ",255," +
        Math.round(135 + intensity * 100) +
        "," +
        (intensity * 0.89 + 0.035) +
        ")";
      ctx.lineWidth = k % 5 ? 1.15 : 2.25;
      ctx.beginPath();
      ctx.moveTo(prev[k][0], prev[k][1]);
      ctx.lineTo(x, y);
      ctx.stroke();
      if (j % 3 === 0 || random() < 0.1) {
        const s = random() * 2.6 + 0.65;
        ctx.fillStyle =
          "rgba(117,255,194," + Math.max(0.08, (light * (h + 300)) / 550) + ")";
        ctx.fillRect(x, y, s, s);
      }
    }
  }
  ctx.restore();
}
