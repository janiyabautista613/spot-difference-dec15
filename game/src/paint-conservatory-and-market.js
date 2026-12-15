// Painters for Chapter 3 (Clockwork Conservatory) and Chapter 4
// (Starlight Night Market). Same contract as the other painters: the
// altered-id set is the only source of difference between the twins.

import {
  bird, cat, circle, curve, ellipse, flower, glow, lantern, line, makeRng,
  poly, roundRect, signBoard, sparkle, speckle, star, stringLights, text,
  verticalGradient, vignette,
} from "./paint-helpers.js";

function leaf(ctx, x, y, len, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, "rgba(20,60,40,0.4)", 1.6);
  ctx.restore();
}

function pottedPlant(ctx, x, y, s, potColour, spots) {
  poly(ctx, [[x - 24 * s, y], [x + 24 * s, y], [x + 17 * s, y + 36 * s], [x - 17 * s, y + 36 * s]], potColour);
  roundRect(ctx, x - 27 * s, y - 8 * s, 54 * s, 12 * s, 5 * s, potColour);
  if (spots) for (const [dx, dy] of [[-11, 14], [2, 22], [12, 12], [-3, 8]])
    circle(ctx, x + dx * s, y + dy * s, 3.6 * s, "rgba(255,246,220,0.9)");
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(ctx, x, y - 6 * s, (44 - Math.abs(i - 3) * 6) * s, a, i % 2 ? "#2e8c5a" : "#3fae6d");
  }
}

function butterfly(ctx, x, y, s, wing, spot) {
  ellipse(ctx, x - 13 * s, y - 8 * s, 14 * s, 10 * s, wing, -0.6);
  ellipse(ctx, x + 13 * s, y - 8 * s, 14 * s, 10 * s, wing, 0.6);
  ellipse(ctx, x - 11 * s, y + 8 * s, 11 * s, 8 * s, wing, 0.5);
  ellipse(ctx, x + 11 * s, y + 8 * s, 11 * s, 8 * s, wing, -0.5);
  circle(ctx, x - 14 * s, y - 9 * s, 4 * s, spot);
  circle(ctx, x + 14 * s, y - 9 * s, 4 * s, spot);
  ellipse(ctx, x, y, 4 * s, 14 * s, "#3d2c4e");
  curve(ctx, [[x - 2 * s, y - 13 * s], [x - 9 * s, y - 22 * s], [x - 14 * s, y - 23 * s]], "#3d2c4e", 1.8 * s);
  curve(ctx, [[x + 2 * s, y - 13 * s], [x + 9 * s, y - 22 * s], [x + 14 * s, y - 23 * s]], "#3d2c4e", 1.8 * s);
}

export function paintConservatory(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(32015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#bfe8d8"], [0.55, "#e6f4d8"], [1, "#f7ecc8"]]);
  glow(ctx, 470, 60, 110, "rgba(255,236,170,0.65)");
  circle(ctx, 470, 58, 26, "#ffdf8a");
  // Glass dome arcs + panes
  ctx.strokeStyle = "rgba(70,130,120,0.55)";
  for (let i = 0; i < 7; i++) {
    ctx.lineWidth = i === 3 ? 5 : 3;
    ctx.beginPath();
    ctx.ellipse(280, 330, 300 - Math.abs(i - 3) * 8, 310, 0, Math.PI + (i - 3) * 0.24, Math.PI * 2 + (i - 3) * 0.24);
    ctx.stroke();
  }
  for (const r of [120, 190, 258]) {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(280, 330, r * 1.18, r, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    const x = rng() * 560, y = rng() * 210;
    line(ctx, x, y, x + 16, y - 26, "rgba(255,255,255,0.35)", 3);
  }
  // Distant tree silhouettes through glass
  for (const [x, r] of [[52, 54], [140, 42], [430, 48], [516, 58]]) {
    circle(ctx, x, 236, r, "rgba(90,160,110,0.45)");
    circle(ctx, x + r * 0.6, 252, r * 0.7, "rgba(90,160,110,0.4)");
  }
  // Great brass gear (top centre)
  const gearTurn = A("c-gear") ? 0.42 : 0;
  ctx.save();
  ctx.translate(280, 92);
  ctx.rotate(gearTurn);
  for (let i = 0; i < 10; i++) {
    ctx.save();
    ctx.rotate((i / 10) * Math.PI * 2);
    roundRect(ctx, -7, -46, 14, 20, 4, "#c9973f");
    ctx.restore();
  }
  circle(ctx, 0, 0, 34, "#e0aa4e");
  circle(ctx, 0, 0, 25, "#f4cd7d");
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, Math.cos(a) * 16, Math.sin(a) * 16, 5.4, "#b57f2e");
  }
  circle(ctx, 0, 0, 8, "#8c5f1e");
  ctx.restore();
  line(ctx, 280, 126, 280, 176, "#b57f2e", 6);
  // Sprinkler mist
  for (let i = 0; i < 60; i++) {
    const a = rng() * Math.PI * 2, d = 30 + rng() * 120;
    circle(ctx, 280 + Math.cos(a) * d, 196 + Math.sin(a) * d * 0.5, 1.6, "rgba(150,210,235,0.55)");
  }
  // Hanging plants + lanterns
  for (const [x, len] of [[70, 84], [176, 58], [384, 62], [500, 92]]) {
    line(ctx, x, 0, x, len, "rgba(70,100,80,0.7)", 2.4);
    poly(ctx, [[x - 20, len], [x + 20, len], [x + 13, len + 24], [x - 13, len + 24]], "#b0623f");
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      leaf(ctx, x, len + 2, 30, a, i % 2 ? "#2e8c5a" : "#57bd7d");
    }
    for (let i = 0; i < 4; i++) flower(ctx, x - 18 + i * 12, len - 8, "#ff8fab", "#fff", 4.4);
  }
  lantern(ctx, 448, 92, 15, A("c-lantern") ? "#54b9e8" : "#ffb84d", "#5a4632");
  lantern(ctx, 118, 168, 12, "#ff8fab", "#5a4632");
  line(ctx, 448, 0, 448, 72, "rgba(90,70,50,0.7)", 2.4);
  line(ctx, 118, 0, 118, 150, "rgba(90,70,50,0.7)", 2.4);

  // Arched garden door + hedge row in the middle distance
  roundRect(ctx, 238, 196, 84, 122, 40, "#8fb8a4");
  roundRect(ctx, 248, 206, 64, 112, 32, "#cfe8d8");
  roundRect(ctx, 256, 214, 48, 104, 24, "#a8d0bc");
  line(ctx, 280, 214, 280, 318, "#7da892", 5);
  circle(ctx, 270, 272, 4, "#c9973f");
  circle(ctx, 290, 272, 4, "#c9973f");
  for (let i = 0; i < 7; i++) flower(ctx, 246 + i * 11, 202 - Math.abs(i - 3) * -4, i % 2 ? "#ff8fab" : "#ffd166", "#fff", 5);
  for (const hx of [52, 128, 428, 504]) {
    circle(ctx, hx, 306, 34, "#5da87d");
    circle(ctx, hx + 26, 314, 26, "#4e9e6d");
    circle(ctx, hx - 26, 314, 26, "#6ab88c");
    for (let i = 0; i < 5; i++) flower(ctx, hx - 24 + i * 13, 292 + (i % 2) * 12, ["#ff8fab", "#ffd166", "#fff"][i % 3], "#ffb703", 4.6);
  }
  butterfly(ctx, 128, 96, 1.15, A("c-butterfly") ? "#54b9e8" : "#ff8c42", "#fff3d6");
  butterfly(ctx, 356, 150, 0.85, "#b388ff", "#ffe9a8");
  butterfly(ctx, 470, 196, 0.72, "#ff6b9d", "#fff");
  bird(ctx, 216, 66, 0.8, "#3f6d5a");

  // Floor: terracotta tiles + moss
  verticalGradient(ctx, 0, 318, 560, 102, [[0, "#d8b48c"], [1, "#b98a5e"]]);
  for (let x = 0; x <= 560; x += 56) line(ctx, x, 320, x - 18, 420, "rgba(120,80,50,0.45)", 3);
  line(ctx, 0, 352, 560, 352, "rgba(120,80,50,0.4)", 3);
  line(ctx, 0, 386, 560, 386, "rgba(120,80,50,0.4)", 3);
  speckle(ctx, rng, 0, 322, 560, 94, 70, ["rgba(90,140,80,0.4)", "rgba(255,240,210,0.35)"], 2.4);

  // Fountain (centre)
  ellipse(ctx, 280, 352, 104, 26, "#7fb8c9");
  ellipse(ctx, 280, 346, 104, 26, "#a8d8e8");
  ellipse(ctx, 280, 346, 88, 20, "#c9ecf7");
  for (let i = 0; i < 16; i++) {
    const x = 196 + rng() * 168;
    line(ctx, x, 342 + rng() * 10, x + 14, 342 + rng() * 10, "rgba(255,255,255,0.7)", 2.2);
  }
  roundRect(ctx, 268, 282, 24, 62, 8, "#8fa8b8");
  ellipse(ctx, 280, 282, 52, 15, "#a8c4d4");
  ellipse(ctx, 280, 278, 52, 15, "#c9e2ee");
  roundRect(ctx, 272, 238, 16, 42, 7, "#8fa8b8");
  ellipse(ctx, 280, 238, 30, 10, "#c9e2ee");
  circle(ctx, 280, 268, 17, "#e0aa4e");
  if (A("c-fountain")) star(ctx, 280, 268, 12, "#8c5f1e");
  else {
    circle(ctx, 280, 268, 10, "#8c5f1e");
    circle(ctx, 280, 268, 5.5, "#f4cd7d");
  }
  for (let i = 0; i < 7; i++) {
    const dx = (i - 3) * 13;
    curve(ctx, [[280, 228], [280 + dx * 1.6, 196], [280 + dx * 2.6, 240]], "rgba(120,200,235,0.8)", 3);
    curve(ctx, [[280 + dx, 272], [280 + dx * 2.2, 300], [280 + dx * 3.4, 340]], "rgba(120,200,235,0.65)", 2.6);
  }
  for (let i = 0; i < 26; i++) circle(ctx, 222 + rng() * 116, 238 + rng() * 104, 1.8, "rgba(190,230,250,0.85)");
  // Lily pads
  for (const [x, y] of [[222, 348], [338, 352], [262, 358]]) {
    ellipse(ctx, x, y, 15, 7, "#3fae6d");
    poly(ctx, [[x, y], [x + 15, y - 4], [x + 15, y + 4]], "#c9ecf7");
  }
  flower(ctx, 338, 348, "#ff8fab", "#ffd93d", 6);
  // Frog
  if (!A("c-frog")) {
    ellipse(ctx, 392, 360, 17, 12, "#57bd7d");
    circle(ctx, 384, 348, 6.4, "#57bd7d");
    circle(ctx, 400, 348, 6.4, "#57bd7d");
    circle(ctx, 384, 347, 3, "#fff"); circle(ctx, 400, 347, 3, "#fff");
    circle(ctx, 384, 347, 1.7, "#263238"); circle(ctx, 400, 347, 1.7, "#263238");
    curve(ctx, [[384, 360], [392, 365], [400, 360]], "#2e6b45", 2.4);
    ellipse(ctx, 392, 366, 10, 6, "#d8f4c8");
  }
  ellipse(ctx, 392, 374, 24, 7, "#3fae6d");

  // Plants everywhere
  pottedPlant(ctx, 92, 330, 1.05, "#c96a4a", !A("c-pot"));
  pottedPlant(ctx, 470, 322, 1.0, "#5a8c7d", true);
  pottedPlant(ctx, 168, 300, 0.78, "#8c6fc4", true);
  pottedPlant(ctx, 404, 292, 0.72, "#d8a13a", false);
  // Tall monstera left + orchid right
  for (let i = 0; i < 8; i++) leaf(ctx, 34, 330, 74 - i * 4, -Math.PI / 2 + (i - 3.5) * 0.34, i % 2 ? "#1f6b45" : "#2e8c5a");
  roundRect(ctx, 12, 330, 46, 52, 6, "#7d5a8c");
  curve(ctx, [[486, 322], [480, 282], [492, 244]], "#2e8c5a", 4);
  for (let i = 0; i < 5; i++) leaf(ctx, 486, 322, 40, -Math.PI / 2 + (i - 2) * 0.5, "#3fae6d");
  flower(ctx, 492, 238, "#ff6b9d", "#fff", 9);
  if (!A("c-orchid")) flower(ctx, 486, 252, "#ff8fab", "#fff", 8);
  flower(ctx, 500, 266, "#ff6b9d", "#fff", 7.4);
  // Flower beds
  for (let i = 0; i < 12; i++) {
    const x = 130 + i * 13, y = 398 + (i % 3) * 6;
    circle(ctx, x, y - 4, 9, "#3fae6d");
    flower(ctx, x, y - 10, ["#ff6b9d", "#ffd166", "#b388ff", "#ff8c42"][i % 4], "#fff", 5.2);
  }
  for (let i = 0; i < 8; i++) {
    const x = 420 + i * 15;
    circle(ctx, x, 402, 8, "#2e8c5a");
    flower(ctx, x, 396, ["#54b9e8", "#ff8fab", "#ffd166"][i % 3], "#fff", 4.8);
  }
  // Watering can
  const can = A("c-can") ? "#e8546d" : "#3f9e94";
  roundRect(ctx, 156, 356, 42, 30, 8, can);
  poly(ctx, [[156, 364], [132, 348], [138, 340], [158, 352]], can);
  ellipse(ctx, 134, 342, 9, 6, can, -0.7);
  curve(ctx, [[198, 362], [218, 350], [212, 376], [198, 380]], can, 6);
  curve(ctx, [[164, 356], [177, 338], [190, 356]], can, 5);
  for (let i = 0; i < 6; i++) circle(ctx, 122 - rng() * 14, 350 + rng() * 18, 1.8, "rgba(120,200,235,0.9)");
  // Toadstools
  const toadstool = (x, y, s) => {
    roundRect(ctx, x - 5 * s, y - 14 * s, 10 * s, 16 * s, 4 * s, "#fdf0d8");
    ellipse(ctx, x, y - 14 * s, 17 * s, 11 * s, "#e8546d");
    circle(ctx, x - 7 * s, y - 18 * s, 3 * s, "#fff");
    circle(ctx, x + 6 * s, y - 15 * s, 2.4 * s, "#fff");
  };
  toadstool(52, 402, 0.9);
  if (A("c-mushroom")) toadstool(500, 374, 1.05);
  // Sign + bench + tools
  signBoard(ctx, 280, 404, 196, 30, "#fdf6e3", "#5a7d5a");
  text(ctx, "MIND THE BUTTERFLIES", 280, 404, 13.5, "#3f6b4a");
  roundRect(ctx, 34, 262, 74, 10, 4, "#a9743f");
  roundRect(ctx, 34, 240, 74, 9, 4, "#b98a5e");
  line(ctx, 44, 272, 44, 296, "#6a4632", 6);
  line(ctx, 98, 272, 98, 296, "#6a4632", 6);
  sparkle(ctx, 210, 150, 7, "#fff3d6");
  sparkle(ctx, 420, 150, 6, "#fff3d6");
  vignette(ctx, 560, 420);
}

export function paintNightMarket(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(42015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#191038"], [0.5, "#34205e"], [0.78, "#6a2d63"], [1, "#93355e"]]);
  for (let i = 0; i < 110; i++) {
    const x = rng() * 560, y = rng() * 220;
    circle(ctx, x, y, 0.7 + rng() * 1.6, `rgba(255,244,214,${0.35 + rng() * 0.65})`);
  }
  // Moon
  glow(ctx, 72, 64, 66, "rgba(255,240,200,0.4)");
  circle(ctx, 72, 64, 27, "#fdf0c8");
  circle(ctx, 62, 56, 5, "#e8d8a8"); circle(ctx, 82, 74, 4, "#e8d8a8"); circle(ctx, 76, 50, 3, "#e8d8a8");
  if (A("m-moon")) circle(ctx, 90, 56, 23, "#241b4d");
  if (A("m-star")) { star(ctx, 238, 58, 13, "#ffd166"); sparkle(ctx, 238, 58, 20, "rgba(255,209,102,0.55)"); }
  sparkle(ctx, 160, 44, 7, "#fff3d6");
  sparkle(ctx, 330, 36, 6, "#fff3d6");
  // Ferris wheel (right background)
  const fx = 452, fy = 148, fr = 86;
  line(ctx, fx, fy, fx - 44, 300, "#4a3a72", 7);
  line(ctx, fx, fy, fx + 44, 300, "#4a3a72", 7);
  ctx.strokeStyle = "#8c7fc4"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(fx, fy, fr * 0.68, 0, Math.PI * 2); ctx.stroke();
  const cabinColours = ["#ff6b9d", "#ffd166", "#3ddc97", "#54b9e8", "#b388ff", "#ff8c42", "#ff6b9d", "#3ddc97"];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const x = fx + Math.cos(a) * fr, y = fy + Math.sin(a) * fr;
    line(ctx, fx, fy, x, y, "rgba(170,155,220,0.65)", 2.6);
    let colour = cabinColours[i];
    if (i === 5 && A("m-ferris-cabin")) colour = "#fdf6e3";
    roundRect(ctx, x - 13, y - 4, 26, 20, 7, colour);
    roundRect(ctx, x - 13, y - 4, 26, 8, 4, "rgba(255,255,255,0.35)");
    circle(ctx, x, y + 6, 3.4, "#fff3d6");
  }
  circle(ctx, fx, fy, 11, "#ffd166");
  star(ctx, fx, fy, 8, "#b57f2e");
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    circle(ctx, fx + Math.cos(a) * fr, fy + Math.sin(a) * fr, 3, i % 2 ? "#ffd166" : "#ff8fab");
  }
  // Rooftop silhouettes
  poly(ctx, [[0, 300], [0, 236], [60, 214], [120, 236], [180, 220], [250, 244], [320, 226], [380, 248], [560, 238], [560, 300]], "#241845");
  for (let i = 0; i < 30; i++) windowGlow(ctx, 14 + rng() * 532, 248 + rng() * 40);
  function windowGlow(c, x, y) { roundRect(c, x, y, 9, 12, 2, "rgba(255,214,140,0.85)"); }

  // Ground
  verticalGradient(ctx, 0, 318, 560, 102, [[0, "#4a2d5e"], [1, "#2c1a44"]]);
  for (let i = 0; i < 40; i++) ellipse(ctx, rng() * 560, 330 + rng() * 82, 16 + rng() * 14, 5, "rgba(255,190,220,0.13)");

  // Stall helper
  const stall = (x, y, w, awnA, awnB, pattern) => {
    roundRect(ctx, x, y, w, 104, 5, "#5e3a4e");
    roundRect(ctx, x + 8, y + 34, w - 16, 62, 4, "#ffe9c4");
    glow(ctx, x + w / 2, y + 62, w * 0.62, "rgba(255,196,110,0.35)");
    for (let i = 0; i < 6; i++) {
      const sx = x - 6 + i * ((w + 12) / 6);
      const sw = (w + 12) / 6;
      if (pattern === "dots") {
        poly(ctx, [[sx, y - 26], [sx + sw, y - 26], [sx + sw + 4, y + 6], [sx - 4, y + 6]], awnA);
        circle(ctx, sx + sw / 2, y - 10, 5, awnB);
      } else {
        poly(ctx, [[sx, y - 26], [sx + sw, y - 26], [sx + sw + 4, y + 6], [sx - 4, y + 6]], i % 2 ? awnB : awnA);
      }
      ellipse(ctx, sx + sw / 2, y + 6, sw / 2 + 2, 7, pattern === "dots" ? awnA : (i % 2 ? awnB : awnA));
    }
    roundRect(ctx, x - 8, y + 92, w + 16, 14, 5, "#7a4f36");
    line(ctx, x + 6, y + 106, x + 6, y + 128, "#4a2d3a", 7);
    line(ctx, x + w - 6, y + 106, x + w - 6, y + 128, "#4a2d3a", 7);
  };
  // Dumpling stall (left)
  stall(36, 222, 196, "#e8546d", "#fdf6e3", "stripes");
  signBoard(ctx, 134, 206, 158, 34, "#fff3d6", "#8c3a4e");
  text(ctx, "MOON DUMPLINGS", 134, 206, 15, "#8c3a4e");
  roundRect(ctx, 46, 258, 176, 62, 6, "#8c4a3a");
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
    const x = 68 + i * 44, y = 274 + r * 32;
    ellipse(ctx, x, y + 11, 20, 7.5, "#5d3a2a");
    ellipse(ctx, x, y + 9, 19, 7, "#c9a86a");
    ellipse(ctx, x, y, 15, 11, "#fff6e0");
    curve(ctx, [[x - 10, y - 6], [x, y - 14], [x + 10, y - 6]], "#d8a860", 3.6);
    circle(ctx, x, y - 9, 3, "#7db86a");
  }
  signBoard(ctx, 150, 336, 76, 36, "#3d2c4e", "#ffd166");
  text(ctx, A("m-sign-price") ? "3 for $9" : "3 for $6", 150, 336, 17, "#ffd166");
  // Steam
  for (const sx of [80, 134, 188]) curve(ctx, [[sx, 252], [sx - 6, 236], [sx + 5, 222]], "rgba(255,255,255,0.55)", 3.4);
  // Sweet stall (right-centre)
  stall(330, 228, 168, "#7d5ac4", "#fdf6e3", A("m-awning") ? "dots" : "stripes");
  signBoard(ctx, 414, 212, 132, 32, "#fff3d6", "#5a3d8c");
  text(ctx, "STAR SWEETS", 414, 212, 16, "#5a3d8c");
  const jarColours = ["#ff6b9d", "#3ddc97", "#ffd166", "#54b9e8", "#b388ff"];
  for (let i = 0; i < 5; i++) {
    const x = 352 + i * 31;
    roundRect(ctx, x, 272, 25, 42, 7, "rgba(220,240,255,0.75)");
    for (let j = 0; j < 6; j++) circle(ctx, x + 6 + (j % 3) * 7, 304 - Math.floor(j / 3) * 11, 4.6, jarColours[(i + j) % 5]);
    roundRect(ctx, x - 2, 264, 29, 10, 4, jarColours[i]);
  }
  for (let i = 0; i < 4; i++) {
    const x = 362 + i * 36;
    line(ctx, x, 322, x, 348, "#f4ead8", 3.4);
    circle(ctx, x, 314, 11, jarColours[i]);
    curve(ctx, [[x - 8, 306], [x, 314], [x + 8, 322]], "rgba(255,255,255,0.7)", 3);
  }
  // Lantern strings across the market
  stringLights(ctx, 6, 128, 280, 168, 36, ["#ffd166", "#ff8fab", "#8be0d4"], 11);
  stringLights(ctx, 280, 168, 554, 118, 32, ["#ff8fab", "#ffd166", "#b388ff"], 11);
  lantern(ctx, 262, 196, 14, "#ff6b9d", "#3d2c4e");
  if (!A("m-lantern")) lantern(ctx, 330, 138, 14, "#ffb84d", "#3d2c4e");
  lantern(ctx, 96, 182, 12, "#3ddc97", "#3d2c4e");
  // Balloons
  const balloon = (x, y, colour) => {
    curve(ctx, [[x, y + 26], [x - 8, y + 52], [x + 4, y + 80]], "rgba(255,255,255,0.6)", 1.8);
    ellipse(ctx, x, y, 20, 25, colour);
    ellipse(ctx, x - 7, y - 9, 6, 10, "rgba(255,255,255,0.45)", -0.4);
    poly(ctx, [[x - 5, y + 24], [x + 5, y + 24], [x, y + 31]], colour);
  };
  balloon(150, 140, A("m-balloon") ? "#3ddc97" : "#ff6b9d");
  balloon(196, 160, "#ffd166");
  balloon(108, 168, "#54b9e8");
  // Crates of oranges (right foreground)
  if (!A("m-crate")) {
    roundRect(ctx, 468, 338, 64, 40, 5, "#a9743f");
    for (let i = 0; i < 4; i++) line(ctx, 476 + i * 16, 338, 476 + i * 16, 378, "#7a4f28", 3);
    for (let i = 0; i < 5; i++) {
      circle(ctx, 480 + i * 12, 336 - (i % 2) * 7, 9, "#ff9e3a");
      leafDot(ctx, 480 + i * 12, 326 - (i % 2) * 7);
    }
  }
  function leafDot(c, x, y) { ellipse(c, x + 4, y, 6, 3.4, "#3fae6d", -0.6); }
  roundRect(ctx, 36, 352, 56, 34, 5, "#8c5f36");
  for (let i = 0; i < 4; i++) circle(ctx, 48 + i * 12, 350, 8.4, "#e8546d");
  // Cat with (maybe) party hat
  cat(ctx, 256, 370, 1.1, "#f4ead8", "#ff6b9d");
  if (A("m-cat-hat")) {
    poly(ctx, [[262, 338], [278, 338], [270, 310]], "#ffd166");
    circle(ctx, 270, 308, 5.4, "#ff6b9d");
    line(ctx, 265, 328, 275, 328, "#e8546d", 4);
  }
  ellipse(ctx, 256, 388, 36, 6, "rgba(0,0,0,0.3)");
  // Bunting + ground lanterns
  for (const [x, c] of [[120, "#ffd166"], [300, "#ff8fab"], [430, "#8be0d4"]]) lantern(ctx, x, 392, 11, c, "#3d2c4e");
  speckle(ctx, rng, 0, 326, 560, 90, 50, ["rgba(255,214,170,0.35)", "rgba(20,10,40,0.4)"], 2);
  vignette(ctx, 560, 420);
}
