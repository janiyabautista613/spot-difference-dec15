// Shared canvas paintbox for Twinlight Tales.
// A seeded random stream is reset for every panel, so the two twins are
// pixel-identical except where a painter deliberately branches on a
// difference id. Helpers favour soft shapes, layered colour and texture
// speckle over flat vector clip-art.

export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  return g;
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function curve(ctx, points, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i][0] + points[i + 1][0]) / 2;
    const my = (points[i][1] + points[i + 1][1]) / 2;
    ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
  }
  ctx.stroke();
}

export function text(ctx, value, x, y, size, colour, align = "center", weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(value, x, y);
}

export function star(ctx, x, y, r, colour, rotation = -Math.PI / 2) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, colour) {
  poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22],
    [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], colour);
}

export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function speckle(ctx, rng, x, y, w, h, count, colours, maxR = 2.2) {
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * h;
    circle(ctx, px, py, 0.6 + rng() * maxR, colours[Math.floor(rng() * colours.length)]);
  }
}

export function grassTufts(ctx, rng, x, y, w, count, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * 26;
    const lean = (rng() - 0.5) * 8;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + lean * 0.4, py - 7, px + lean, py - 11 - rng() * 6);
    ctx.stroke();
  }
}

export function flower(ctx, x, y, petal, centre = "#ffd93d", r = 6) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.45, petal, a);
  }
  circle(ctx, x, y, r * 0.42, centre);
}

export function pineTree(ctx, x, y, h, dark, light, snow = null) {
  roundRect(ctx, x - 4, y - h * 0.16, 8, h * 0.18, 3, "#5b3a29");
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const t = i / layers;
    const w = h * 0.52 * (1 - t * 0.62);
    const top = y - h + t * h * 0.72;
    const bottom = top + h * 0.34;
    poly(ctx, [[x - w / 2, bottom], [x, top], [x + w / 2, bottom]], i % 2 ? light : dark);
    if (snow) {
      poly(ctx, [[x - w * 0.3, bottom - h * 0.07], [x, top + h * 0.05], [x + w * 0.3, bottom - h * 0.07],
        [x + w * 0.14, bottom - h * 0.1], [x, bottom - h * 0.05], [x - w * 0.14, bottom - h * 0.1]], snow);
    }
  }
}

export function roundTree(ctx, x, y, r, dark, light, trunk = "#6b4430") {
  roundRect(ctx, x - 5, y - r * 0.9, 10, r * 0.95, 4, trunk);
  line(ctx, x, y - r * 0.7, x - r * 0.55, y - r * 1.25, trunk, 6);
  line(ctx, x, y - r * 0.75, x + r * 0.6, y - r * 1.3, trunk, 6);
  circle(ctx, x - r * 0.55, y - r * 1.35, r * 0.62, dark);
  circle(ctx, x + r * 0.55, y - r * 1.4, r * 0.66, dark);
  circle(ctx, x, y - r * 1.75, r * 0.78, light);
  circle(ctx, x - r * 0.35, y - r * 1.9, r * 0.34, "rgba(255,255,255,0.18)");
}

export function cloud(ctx, x, y, s, colour) {
  ellipse(ctx, x, y, 34 * s, 15 * s, colour);
  ellipse(ctx, x - 24 * s, y + 4 * s, 24 * s, 12 * s, colour);
  ellipse(ctx, x + 26 * s, y + 4 * s, 26 * s, 13 * s, colour);
  ellipse(ctx, x + 2 * s, y - 10 * s, 24 * s, 15 * s, colour);
}

export function bird(ctx, x, y, s, colour) {
  curve(ctx, [[x - 13 * s, y], [x - 5 * s, y - 7 * s], [x, y]], colour, 2.4 * s);
  curve(ctx, [[x, y], [x + 6 * s, y - 7 * s], [x + 14 * s, y - 1 * s]], colour, 2.4 * s);
}

export function cat(ctx, x, y, s, body, scarf = null) {
  ellipse(ctx, x, y, 17 * s, 12 * s, body);
  circle(ctx, x + 15 * s, y - 11 * s, 10 * s, body);
  poly(ctx, [[x + 8 * s, y - 18 * s], [x + 10 * s, y - 27 * s], [x + 15 * s, y - 19 * s]], body);
  poly(ctx, [[x + 17 * s, y - 19 * s], [x + 22 * s, y - 27 * s], [x + 24 * s, y - 17 * s]], body);
  curve(ctx, [[x - 16 * s, y - 2 * s], [x - 27 * s, y - 10 * s], [x - 24 * s, y - 22 * s]], body, 5 * s);
  circle(ctx, x + 18 * s, y - 12 * s, 1.7 * s, "#263238");
  line(ctx, x + 23 * s, y - 8 * s, x + 29 * s, y - 9 * s, "rgba(38,50,56,0.55)", 1.2 * s);
  line(ctx, x + 23 * s, y - 6 * s, x + 29 * s, y - 4 * s, "rgba(38,50,56,0.55)", 1.2 * s);
  if (scarf) {
    roundRect(ctx, x + 6 * s, y - 6 * s, 17 * s, 6 * s, 3 * s, scarf);
    roundRect(ctx, x + 17 * s, y - 2 * s, 6 * s, 13 * s, 3 * s, scarf);
  }
}

export function lantern(ctx, x, y, r, colour, cap = "#3d2c4e") {
  glow(ctx, x, y, r * 3.1, "rgba(255,196,86,0.28)");
  ellipse(ctx, x, y, r * 0.82, r, colour);
  ctx.strokeStyle = "rgba(90,40,20,0.35)";
  ctx.lineWidth = 1.4;
  for (const t of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x + t * r, y, r * 0.3, r * 0.96, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.42, y - r - 4, r * 0.84, 6, 3, cap);
  roundRect(ctx, x - r * 0.42, y + r - 2, r * 0.84, 6, 3, cap);
  line(ctx, x, y + r + 4, x, y + r + 13, "#e8b34b", 2.5);
}

export function windowPane(ctx, x, y, w, h, lit, frame = "#4a3527") {
  roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 5, frame);
  roundRect(ctx, x, y, w, h, 3, lit ? "#ffd98a" : "#33506b");
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 0.95, "rgba(255,205,110,0.35)");
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (!lit) line(ctx, x + 4, y + h - 5, x + w - 8, y + 5, "rgba(255,255,255,0.35)", 3);
}

export function signBoard(ctx, x, y, w, h, board, edge) {
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 8, edge);
  roundRect(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 6, board);
  circle(ctx, x - w / 2 + 11, y - h / 2 + 11, 2.4, edge);
  circle(ctx, x + w / 2 - 11, y - h / 2 + 11, 2.4, edge);
  circle(ctx, x - w / 2 + 11, y + h / 2 - 11, 2.4, edge);
  circle(ctx, x + w / 2 - 11, y + h / 2 - 11, 2.4, edge);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colours, count = 9) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
  }
  curve(ctx, pts, "rgba(60,40,30,0.65)", 2);
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    poly(ctx, [[px - 9, py], [px + 9, py], [px, py + 17]], colours[i % colours.length]);
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, colours, count = 11) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
  }
  curve(ctx, pts, "rgba(20,16,40,0.8)", 2);
  const bulbs = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    bulbs.push([px, py]);
    line(ctx, px, py, px, py + 6, "rgba(20,16,40,0.8)", 2);
    glow(ctx, px, py + 12, 17, "rgba(255,210,110,0.30)");
    circle(ctx, px, py + 12, 5.5, colours[i % colours.length]);
    circle(ctx, px - 1.8, py + 10, 1.7, "rgba(255,255,255,0.85)");
  }
  return bulbs;
}

export function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(20,12,30,0.20)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
