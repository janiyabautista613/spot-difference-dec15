// Painters for Chapter 1 (Lantern Harbor) and Chapter 2 (Bakery Lane).
// Each painter receives the set of altered difference ids: empty for the
// left twin, every id for the right twin. Branching on an id is the only
// way the twins may differ.

import {
  bird, bunting, cat, circle, cloud, curve, ellipse, flower, glow, lantern,
  line, makeRng, poly, roundRect, roundTree, signBoard, sparkle, speckle,
  star, stringLights, text, verticalGradient, vignette, windowPane,
} from "./paint-helpers.js";

export function paintLanternHarbor(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(12015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#232c5c"], [0.42, "#6a4a7d"], [0.68, "#e2705e"], [0.82, "#ffb37a"], [1, "#ffd9a0"]]);
  for (let i = 0; i < 70; i++) {
    const x = rng() * 560, y = rng() * 150;
    circle(ctx, x, y, 0.8 + rng() * 1.5, `rgba(255,244,214,${0.35 + rng() * 0.6})`);
  }
  glow(ctx, 292, 252, 130, "rgba(255,166,88,0.55)");
  circle(ctx, 292, 256, 34, "#ffcf87");
  circle(ctx, 292, 256, 27, "#ffe3ae");
  cloud(ctx, 92, 84, 1.05, "rgba(94,72,128,0.85)");
  cloud(ctx, 392, 58, 0.85, "rgba(80,62,118,0.85)");
  cloud(ctx, 196, 128, 0.7, "rgba(255,170,140,0.55)");
  cloud(ctx, 500, 150, 0.62, "rgba(255,170,140,0.45)");
  if (!A("h-gull")) bird(ctx, 148, 66, 1.25, "#1d2447");
  bird(ctx, 196, 92, 0.95, "#232b52");
  bird(ctx, 108, 104, 0.8, "#232b52");
  bird(ctx, 352, 74, 1.05, "#1d2447");
  bird(ctx, 398, 104, 0.75, "#2a3260");

  // Distant headland and far shore lights
  poly(ctx, [[0, 262], [120, 228], [230, 252], [330, 238], [560, 258], [560, 300], [0, 300]], "#3c3468");
  for (let i = 0; i < 26; i++) circle(ctx, 14 + rng() * 532, 252 + rng() * 22, 1.6, "rgba(255,214,140,0.9)");

  // Sea
  verticalGradient(ctx, 0, 282, 560, 84, [[0, "#e88a63"], [0.25, "#7d5a8c"], [1, "#2e3a6e"]]);
  for (let i = 0; i < 90; i++) {
    const x = rng() * 560, y = 288 + rng() * 72, w = 8 + rng() * 30;
    line(ctx, x, y, x + w, y, rng() > 0.55 ? "rgba(255,205,150,0.55)" : "rgba(190,205,255,0.35)", 2);
  }
  for (let i = 0; i < 22; i++) line(ctx, 268 + rng() * 48, 290 + i * 3.4, 292 + rng() * 48, 290 + i * 3.4, "rgba(255,220,160,0.75)", 2.4);

  // Lighthouse on its rock (right)
  poly(ctx, [[420, 306], [452, 268], [512, 268], [540, 306], [540, 322], [420, 322]], "#4a3d63");
  poly(ctx, [[438, 306], [466, 278], [500, 284], [522, 306]], "#5d4c78");
  const stripe = A("h-lighthouse-stripe") ? "#1f9e94" : "#d84f4f";
  poly(ctx, [[452, 272], [458, 128], [486, 128], [492, 272]], "#f4ead8");
  poly(ctx, [[455, 226], [457, 196], [488, 196], [490, 226]], stripe);
  poly(ctx, [[458, 160], [459, 128], [486, 128], [487, 160]], stripe);
  poly(ctx, [[453, 258], [454, 240], [491, 240], [492, 258]], stripe);
  roundRect(ctx, 450, 112, 44, 12, 4, "#33305e");
  roundRect(ctx, 458, 88, 28, 26, 4, "#ffe9a8");
  glow(ctx, 472, 101, 58, "rgba(255,224,150,0.65)");
  poly(ctx, [[454, 88], [472, 66], [490, 88]], "#33305e");
  circle(ctx, 472, 63, 4, "#ffd166");
  poly(ctx, [[458, 96], [300, 150], [300, 196], [458, 110]], "rgba(255,230,160,0.16)");
  windowPane(ctx, 466, 172, 12, 16, true, "#33305e");
  roundRect(ctx, 464, 244, 16, 28, 7, "#33305e");
  circle(ctx, 476, 258, 2.2, "#ffd166");

  // Cottages (left)
  const cottage = (x, y, w, h, wall, roof) => {
    roundRect(ctx, x, y, w, h, 4, wall);
    poly(ctx, [[x - 8, y + 4], [x + w / 2, y - h * 0.52], [x + w + 8, y + 4]], roof);
    roundRect(ctx, x + w - 18, y - h * 0.42, 11, 24, 3, "#7a5a48");
    for (let i = 0; i < 3; i++) circle(ctx, x + w - 12 + i * 3, y - h * 0.48 - i * 9, 5 + i * 2.4, "rgba(240,235,255,0.5)");
  };
  cottage(18, 196, 96, 82, "#f2d5b8", "#8c4a56");
  cottage(122, 216, 78, 62, "#cfe0ea", "#4a5d8c");
  cottage(196, 232, 58, 46, "#f6e3c2", "#6a7d5a");
  windowPane(ctx, 54, 210, 24, 24, !A("h-window"));
  windowPane(ctx, 88, 210, 18, 24, true);
  roundRect(ctx, 30, 244, 20, 34, 8, "#6a4632");
  circle(ctx, 45, 262, 2.4, "#ffd166");
  windowPane(ctx, 136, 230, 20, 20, true);
  windowPane(ctx, 168, 230, 20, 20, false);
  roundRect(ctx, 150, 254, 18, 24, 7, "#4a5d8c");
  windowPane(ctx, 212, 242, 16, 16, true);
  for (let i = 0; i < 9; i++) flower(ctx, 26 + i * 11, 282 + (i % 2) * 5, i % 2 ? "#ff8fab" : "#ffd166", "#fff3d6", 4.6);
  roundTree(ctx, 226, 252, 26, "#3f5a52", "#527a68", "#4a3527");

  // Boats
  const boat = (x, y, s, hull, sailColour) => {
    line(ctx, x, y - 78 * s, x, y, "#4a3527", 4 * s);
    poly(ctx, [[x + 4 * s, y - 74 * s], [x + 4 * s, y - 8 * s], [x + 44 * s, y - 8 * s]], sailColour);
    poly(ctx, [[x - 4 * s, y - 66 * s], [x - 4 * s, y - 8 * s], [x - 34 * s, y - 8 * s]], "#f7ead2");
    poly(ctx, [[x - 46 * s, y], [x + 52 * s, y], [x + 38 * s, y + 20 * s], [x - 32 * s, y + 20 * s]], hull);
    roundRect(ctx, x - 46 * s, y - 5 * s, 98 * s, 8 * s, 4 * s, "#6a4632");
    circle(ctx, x - 20 * s, y + 9 * s, 4.4 * s, "#ffd98a");
    circle(ctx, x + 2 * s, y + 9 * s, 4.4 * s, "#ffd98a");
    circle(ctx, x + 24 * s, y + 9 * s, 4.4 * s, "#ffd98a");
  };
  boat(262, 292, 1.0, "#8c4a56", "#fdf3dd");
  if (A("h-sail-star")) {
    circle(ctx, 284, 228, 13, "#7d6fc4");
    circle(ctx, 290, 223, 11, "#fdf3dd");
  } else {
    star(ctx, 284, 228, 15, "#e2705e");
  }
  boat(392, 306, 0.62, "#3f6d8c", "#ffe3c2");
  boat(96, 318, 0.55, "#5a7d5a", "#f7ead2");
  // Buoys
  const buoy = (x, y, colour) => {
    poly(ctx, [[x - 11, y + 8], [x, y - 16], [x + 11, y + 8]], colour);
    roundRect(ctx, x - 12, y + 6, 24, 7, 3, "#f4ead8");
    circle(ctx, x, y - 19, 4, "#ffd166");
    ellipse(ctx, x, y + 16, 20, 4, "rgba(255,255,255,0.35)");
  };
  buoy(170, 330, "#d84f4f");
  buoy(330, 344, "#3f9e94");
  if (A("h-buoy")) buoy(522, 332, "#e8a13a");

  // Dock foreground
  verticalGradient(ctx, 0, 352, 560, 68, [[0, "#7a5638"], [1, "#54391f"]]);
  for (let x = 6; x < 560; x += 34) line(ctx, x, 354, x - 8, 420, "rgba(40,24,12,0.5)", 3);
  line(ctx, 0, 376, 560, 376, "rgba(40,24,12,0.45)", 3);
  line(ctx, 0, 398, 560, 398, "rgba(40,24,12,0.4)", 3);
  for (const px of [40, 150, 300, 420, 530]) {
    roundRect(ctx, px, 338, 13, 44, 4, "#5d4028");
    circle(ctx, px + 6, 340, 7, "#7a5638");
    curve(ctx, [[px + 6, 346], [px + 34, 358], [px + 62, 346]], "#c9a86a", 3);
  }
  // Crates, barrels, rope, fish basket
  const crate = (x, y, s) => {
    roundRect(ctx, x, y, 40 * s, 34 * s, 3, "#a9743f");
    line(ctx, x, y, x + 40 * s, y + 34 * s, "#7a4f28", 3.4 * s);
    line(ctx, x + 40 * s, y, x, y + 34 * s, "#7a4f28", 3.4 * s);
    ctx.strokeStyle = "#7a4f28"; ctx.lineWidth = 3.4 * s;
    ctx.strokeRect(x + 2, y + 2, 36 * s, 30 * s);
  };
  crate(196, 368, 1); crate(206, 338, 0.82); crate(492, 376, 0.9);
  const barrel = (x, y) => {
    ellipse(ctx, x, y, 17, 24, "#8c5f36");
    ellipse(ctx, x, y - 22, 15, 6, "#a9743f");
    line(ctx, x - 16, y - 8, x + 16, y - 8, "#4a3527", 4);
    line(ctx, x - 16, y + 10, x + 16, y + 10, "#4a3527", 4);
  };
  barrel(120, 386); barrel(152, 392);
  ctx.strokeStyle = "#c9a86a"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(282, 398, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(282, 398, 10, 0, Math.PI * 2); ctx.stroke();
  ellipse(ctx, 70, 398, 26, 11, "#a9743f");
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 56 + i * 10, 392 - (i % 2) * 4, 9, 4.5, "#bcd6e8", -0.4);
    poly(ctx, [[48 + i * 10, 392], [42 + i * 10, 387], [42 + i * 10, 397]], "#8fb8d8");
  }
  cat(ctx, 446, 372, 1.05, "#6a7099", A("h-cat") ? "#3ddc97" : "#e8546d");
  ellipse(ctx, 446, 388, 34, 6, "rgba(0,0,0,0.25)");

  // Lantern strings from cottage to mast to lighthouse
  stringLights(ctx, 10, 150, 262, 196, 34, ["#ffd166", "#ff8fab", "#8be0d4"], 10);
  stringLights(ctx, 262, 196, 466, 150, 30, ["#8be0d4", "#ffd166", "#ff8fab"], 9);
  if (!A("h-lantern")) lantern(ctx, 96, 158, 15, "#ffb84d");
  lantern(ctx, 340, 176, 13, "#ff8fab");
  lantern(ctx, 30, 300, 12, "#ffd166");

  signBoard(ctx, 356, 336, 96, 44, "#f7ead2", "#6a4632");
  text(ctx, "DOCK", 330, 336, 16, "#6a4632");
  text(ctx, A("h-sign-number") ? "9" : "7", 386, 336, 30, "#c0392b");
  line(ctx, 356, 358, 356, 386, "#54391f", 6);
  sparkle(ctx, 520, 44, 8, "#fff3d6");
  sparkle(ctx, 60, 40, 6, "#fff3d6");
  vignette(ctx, 560, 420);
}

export function paintBakeryLane(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(22015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#8fd8e8"], [0.5, "#cdeecf"], [1, "#fdf0d0"]]);
  circle(ctx, 66, 56, 26, "#ffd93d");
  glow(ctx, 66, 56, 70, "rgba(255,217,61,0.5)");
  cloud(ctx, 190, 52, 0.9, "rgba(255,255,255,0.95)");
  cloud(ctx, 356, 38, 0.7, "rgba(255,255,255,0.9)");
  bird(ctx, 268, 84, 0.9, "#3d5a6c");
  bird(ctx, 310, 104, 0.7, "#3d5a6c");

  // Far rooftops
  for (const [x, w, h, c] of [[0, 90, 120, "#b8d4c8"], [84, 80, 150, "#c9b8d8"], [330, 84, 132, "#b8d4c8"], [492, 76, 158, "#d8c4a8"]]) {
    roundRect(ctx, x, 300 - h, w, h, 3, c);
    poly(ctx, [[x - 5, 302 - h], [x + w / 2, 268 - h], [x + w + 5, 302 - h]], "#8c6a7d");
    for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++)
      windowPane(ctx, x + 12 + col * (w / 3.2), 316 - h + r * 34, 15, 19, rng() > 0.6, "#6a7d8c");
  }

  // Clock tower (right)
  roundRect(ctx, 438, 96, 64, 224, 5, "#e8d5b0");
  poly(ctx, [[430, 100], [470, 40], [510, 100]], "#7d5a8c");
  circle(ctx, 470, 36, 6, "#ffd166");
  circle(ctx, 470, 84, 27, "#fdf6e3");
  ctx.strokeStyle = "#7d5a8c"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(470, 84, 27, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 470 + Math.cos(a) * 21, 84 + Math.sin(a) * 21, 470 + Math.cos(a) * 24.5, 84 + Math.sin(a) * 24.5, "#7d5a8c", 2.4);
  }
  const hourA = A("b-clock") ? -0.5 : 2.35;
  line(ctx, 470, 84, 470 + Math.cos(hourA) * 14, 84 + Math.sin(hourA) * 14, "#3d2c4e", 4.5);
  line(ctx, 470, 84, 470 + Math.cos(-1.15) * 20, 84 + Math.sin(-1.15) * 20, "#3d2c4e", 3.2);
  circle(ctx, 470, 84, 3.6, "#c0392b");
  windowPane(ctx, 458, 140, 24, 34, false, "#7d5a8c");
  // Curtained window under tower
  roundRect(ctx, 430, 192, 64, 52, 5, "#6a4632");
  roundRect(ctx, 435, 197, 54, 42, 3, "#bfe3f0");
  const curtain = A("b-curtain") ? "#3f9e94" : "#e8546d";
  if (A("b-curtain")) {
    for (let i = 0; i < 4; i++) roundRect(ctx, 437 + i * 13, 197, 8, 42, 3, curtain);
  } else {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) circle(ctx, 444 + i * 17, 206 + j * 14, 4.6, curtain);
  }
  roundRect(ctx, 424, 244, 76, 12, 5, "#7a4f28");
  for (let i = 0; i < 6; i++) flower(ctx, 434 + i * 12, 242, i % 2 ? "#ff8fab" : "#ffd166", "#fff", 5);

  // Bakery building (left-centre)
  roundRect(ctx, 36, 140, 228, 186, 6, "#fdf0d8");
  roundRect(ctx, 36, 140, 228, 186, 6, "rgba(201,93,78,0.08)");
  poly(ctx, [[24, 146], [150, 84], [276, 146]], "#c95d4e");
  for (let i = 0; i < 9; i++) line(ctx, 44 + i * 26, 140, 74 + i * 15, 104, "rgba(120,50,40,0.5)", 4);
  roundRect(ctx, 218, 96, 16, 34, 3, "#a9745a");
  for (let i = 0; i < 3; i++) circle(ctx, 226 + i * 4, 88 - i * 11, 6 + i * 2.6, "rgba(255,255,255,0.75)");
  signBoard(ctx, 150, 128, 176, 40, "#fff8ea", "#8c4a3a");
  text(ctx, A("b-sign") ? "MOSS & CRUM" : "MOSS & CRUMB", 150, 121, 21, "#8c4a3a");
  text(ctx, "· BAKERY ·", 150, 139, 11, "#c98a5a");
  // Striped awning
  const awnA = A("b-awning") ? "#3f7d9e" : "#c95d4e";
  for (let i = 0; i < 8; i++) {
    const x = 48 + i * 26;
    poly(ctx, [[x, 168], [x + 26, 168], [x + 30, 198], [x - 4, 198]], i % 2 ? "#fdf6e3" : awnA);
    ellipse(ctx, x + 13, 198, 15, 7, i % 2 ? "#fdf6e3" : awnA);
  }
  // Shop window with bread
  roundRect(ctx, 52, 206, 132, 96, 7, "#6a4632");
  roundRect(ctx, 58, 212, 120, 84, 5, "#ffe9c4");
  glow(ctx, 118, 254, 76, "rgba(255,196,110,0.4)");
  for (const sy of [238, 268]) {
    roundRect(ctx, 62, sy, 112, 6, 3, "#a9743f");
  }
  const loaf = (x, y, s, c) => {
    ellipse(ctx, x, y, 17 * s, 10 * s, c);
    for (let i = -1; i <= 1; i++) line(ctx, x + i * 8 * s - 3, y - 6 * s, x + i * 8 * s + 3, y - 1 * s, "#a9743f", 2.2);
  };
  loaf(84, 230, 1, "#e8a95c"); loaf(122, 230, 1, "#d98c3f"); loaf(158, 230, 0.92, "#e8a95c");
  if (!A("b-bread")) loaf(84, 260, 1, "#d98c3f");
  loaf(122, 260, 0.95, "#e8a95c");
  // Croissants + cake stand
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = "#c97f36"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(150 + i * 4, 262, 9 - i * 2, 0.4, Math.PI - 0.4); ctx.stroke();
  }
  roundRect(ctx, 96, 282, 44, 5, 2, "#b8c4cc");
  line(ctx, 118, 287, 118, 294, "#8c9aa4", 4);
  roundRect(ctx, 100, 264, 36, 18, 4, "#ff8fab");
  roundRect(ctx, 100, 264, 36, 7, 3, "#fff3f6");
  circle(ctx, 118, 260, 5, "#d8344f");
  line(ctx, 118, 256, 122, 250, "#3f7d4e", 2);
  // Door + upper windows
  roundRect(ctx, 198, 216, 48, 110, 20, "#5a7d6a");
  windowPane(ctx, 210, 228, 24, 30, true, "#47685a");
  circle(ctx, 238, 282, 3.4, "#ffd166");
  roundRect(ctx, 204, 306, 36, 14, 4, "#47685a");
  text(ctx, "OPEN", 222, 313, 10, "#ffe9a8");

  // Neighbour house with flower boxes (centre-right)
  roundRect(ctx, 276, 168, 140, 158, 6, "#d8ecdf");
  poly(ctx, [[266, 174], [346, 116], [426, 174]], "#5a7d6a");
  windowPane(ctx, 296, 190, 30, 38, false, "#47685a");
  windowPane(ctx, 356, 190, 30, 38, true, "#47685a");
  roundRect(ctx, 288, 228, 116, 18, 6, "#7a4f28");
  const bloom = A("b-flowers") ? "#8c6fe8" : "#ff6b9d";
  for (let i = 0; i < 8; i++) {
    circle(ctx, 298 + i * 14, 232, 8, "#4e8c5a");
    flower(ctx, 298 + i * 14, 226, i % 2 ? bloom : "#ffd166", "#fff", 5.4);
  }
  roundRect(ctx, 324, 262, 42, 64, 18, "#8c4a3a");
  windowPane(ctx, 334, 272, 22, 24, true, "#6a3527");
  circle(ctx, 358, 300, 3, "#ffd166");
  lantern(ctx, 292, 272, 11, "#ffd166");
  lantern(ctx, 402, 272, 11, "#ff8fab");

  // Street
  verticalGradient(ctx, 0, 326, 560, 94, [[0, "#cbb79a"], [1, "#a98f6e"]]);
  for (let i = 0; i < 46; i++) {
    const x = rng() * 560, y = 334 + rng() * 78;
    ellipse(ctx, x, y, 13 + rng() * 12, 5 + rng() * 3, "rgba(120,96,66,0.35)");
  }
  roundRect(ctx, 0, 322, 560, 10, 4, "#8c7557");
  // Café table + chairs
  ellipse(ctx, 286, 352, 30, 9, "#fdf6e3");
  line(ctx, 286, 358, 286, 384, "#6a7d8c", 5);
  circle(ctx, 274, 346, 7, "#c95d4e");
  roundRect(ctx, 292, 338, 12, 10, 3, "#fff");
  curve(ctx, [[298, 334], [296, 328], [300, 322]], "rgba(120,120,140,0.6)", 2);
  for (const cx of [244, 322]) {
    roundRect(ctx, cx, 344, 22, 6, 3, "#5a7d6a");
    line(ctx, cx + 3, 350, cx + 3, 378, "#47685a", 4);
    line(ctx, cx + 19, 350, cx + 19, 378, "#47685a", 4);
    roundRect(ctx, cx, 322, 22, 22, 5, "rgba(90,125,106,0.85)");
  }
  // Bicycle with basket
  const wheel = (x, y) => {
    ctx.strokeStyle = "#37474f"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI;
      line(ctx, x - Math.cos(a) * 22, y - Math.sin(a) * 22, x + Math.cos(a) * 22, y + Math.sin(a) * 22, "rgba(55,71,79,0.45)", 1.6);
    }
    circle(ctx, x, y, 4, "#37474f");
  };
  wheel(362, 356); wheel(428, 356);
  line(ctx, 362, 356, 392, 322, "#c95d4e", 5);
  line(ctx, 392, 322, 428, 356, "#c95d4e", 5);
  line(ctx, 392, 322, 398, 356, "#c95d4e", 5);
  line(ctx, 362, 356, 398, 356, "#c95d4e", 4);
  line(ctx, 386, 318, 402, 318, "#37474f", 5);
  curve(ctx, [[424, 322], [436, 312], [446, 318]], "#37474f", 4.5);
  roundRect(ctx, 416, 322, 34, 24, 4, "#a9743f");
  for (let i = 0; i < 4; i++) line(ctx, 420 + i * 8, 322, 420 + i * 8, 346, "#7a4f28", 2.4);
  if (A("b-bicycle")) {
    for (let i = 0; i < 5; i++) flower(ctx, 422 + i * 6, 318 - (i % 2) * 6, i % 2 ? "#ff6b9d" : "#ffd166", "#fff", 5.6);
    circle(ctx, 433, 324, 9, "#4e8c5a");
  } else {
    loaf(433, 318, 0.8, "#e8a95c");
  }
  cat(ctx, 492, 366, 1.0, "#e8913a", "#3f7d9e");
  ellipse(ctx, 492, 382, 32, 6, "rgba(0,0,0,0.18)");
  // Pigeons
  const pigeon = (x, y, flip) => {
    ellipse(ctx, x, y, 13, 9, "#8fa3b8");
    circle(ctx, x + flip * 12, y - 8, 6.4, "#6a8299");
    poly(ctx, [[x + flip * 17, y - 8], [x + flip * 23, y - 6], [x + flip * 17, y - 4]], "#e8a13a");
    poly(ctx, [[x - flip * 12, y - 2], [x - flip * 24, y - 8], [x - flip * 22, y + 3]], "#6a8299");
    circle(ctx, x + flip * 13, y - 9, 1.6, "#263238");
    line(ctx, x - 3, y + 8, x - 3, y + 14, "#e8703a", 2.4);
    line(ctx, x + 4, y + 8, x + 4, y + 14, "#e8703a", 2.4);
  };
  if (!A("b-pigeon")) pigeon(84, 362, 1);
  pigeon(126, 378, -1);
  pigeon(176, 360, 1);
  // Planters, lamp, bunting
  for (const px of [36, 520]) {
    roundRect(ctx, px - 18, 368, 36, 26, 5, "#b0623f");
    circle(ctx, px, 362, 19, "#4e8c5a");
    for (let i = 0; i < 5; i++) flower(ctx, px - 13 + i * 7, 354 + (i % 2) * 8, i % 2 ? "#ff8fab" : "#ffd166", "#fff", 4.6);
  }
  line(ctx, 530, 392, 530, 268, "#37474f", 6);
  lantern(ctx, 530, 256, 13, "#ffd98a", "#37474f");
  bunting(ctx, 30, 96, 300, 128, 30, ["#ff6b9d", "#ffd166", "#3ddc97", "#54b9e8"], 10);
  bunting(ctx, 300, 128, 536, 92, 26, ["#54b9e8", "#ff8fab", "#ffd166", "#3ddc97"], 9);
  speckle(ctx, rng, 0, 330, 560, 84, 60, ["rgba(255,255,255,0.25)", "rgba(90,70,50,0.25)"], 1.8);
  vignette(ctx, 560, 420);
}
