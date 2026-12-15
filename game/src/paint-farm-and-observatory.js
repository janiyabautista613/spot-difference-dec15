// Painters for Chapter 5 (Puddleduck Farm) and Chapter 6 (Aurora
// Observatory). Same contract: the altered-id set is the only source of
// difference between the two twins.

import {
  bird, circle, cloud, curve, ellipse, flower, glow, grassTufts, lantern,
  line, makeRng, pineTree, poly, roundRect, roundTree, signBoard, sparkle,
  speckle, star, stringLights, text, verticalGradient, vignette, windowPane,
} from "./paint-helpers.js";

function sunflower(ctx, x, y, s, face) {
  line(ctx, x, y + 70 * s, x, y, "#3f7d3a", 6 * s);
  ellipse(ctx, x - 16 * s, y + 42 * s, 16 * s, 8 * s, "#4e9e4a", -0.6);
  ellipse(ctx, x + 16 * s, y + 54 * s, 16 * s, 8 * s, "#57b04e", 0.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 21 * s, y + Math.sin(a) * 21 * s, 13 * s, 7 * s, i % 2 ? "#ffd93d" : "#ffb703", a);
  }
  circle(ctx, x, y, 17 * s, "#7a4f28");
  if (face) {
    circle(ctx, x - 6 * s, y - 3 * s, 2.4 * s, "#3d2a14");
    circle(ctx, x + 6 * s, y - 3 * s, 2.4 * s, "#3d2a14");
    curve(ctx, [[x - 7 * s, y + 4 * s], [x, y + 10 * s], [x + 7 * s, y + 4 * s]], "#3d2a14", 2.6 * s);
    circle(ctx, x - 11 * s, y + 3 * s, 3.4 * s, "rgba(255,140,120,0.8)");
    circle(ctx, x + 11 * s, y + 3 * s, 3.4 * s, "rgba(255,140,120,0.8)");
  } else {
    for (let i = 0; i < 9; i++) circle(ctx, x - 9 * s + (i % 3) * 9 * s, y - 8 * s + Math.floor(i / 3) * 8 * s, 2.2 * s, "#5d3a1a");
  }
}

function hen(ctx, x, y, s, body) {
  ellipse(ctx, x, y, 16 * s, 12 * s, body);
  circle(ctx, x + 14 * s, y - 10 * s, 8 * s, body);
  poly(ctx, [[x - 14 * s, y - 4 * s], [x - 26 * s, y - 18 * s], [x - 10 * s, y - 14 * s]], body);
  circle(ctx, x + 12 * s, y - 18 * s, 4.4 * s, "#e8546d");
  circle(ctx, x + 17 * s, y - 19 * s, 4 * s, "#e8546d");
  poly(ctx, [[x + 21 * s, y - 10 * s], [x + 29 * s, y - 7 * s], [x + 21 * s, y - 4 * s]], "#ffb703");
  circle(ctx, x + 16 * s, y - 11 * s, 1.8 * s, "#263238");
  ellipse(ctx, x - 2 * s, y, 10 * s, 7 * s, "rgba(0,0,0,0.10)", -0.4);
  line(ctx, x - 4 * s, y + 11 * s, x - 4 * s, y + 19 * s, "#e8913a", 2.6 * s);
  line(ctx, x + 5 * s, y + 11 * s, x + 5 * s, y + 19 * s, "#e8913a", 2.6 * s);
}

export function paintPuddleduckFarm(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(52015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#6ec6f0"], [0.55, "#bdeaf7"], [1, "#fdf3d0"]]);
  glow(ctx, 70, 62, 84, "rgba(255,220,110,0.6)");
  circle(ctx, 70, 62, 30, "#ffd93d");
  circle(ctx, 70, 62, 23, "#ffe98a");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    line(ctx, 70 + Math.cos(a) * 38, 62 + Math.sin(a) * 38, 70 + Math.cos(a) * 50, 62 + Math.sin(a) * 50, "#ffc93d", 5);
  }
  if (A("f-cloud")) {
    cloud(ctx, 150, 62, 0.85, "rgba(255,255,255,0.95)");
    ellipse(ctx, 150, 44, 30, 16, "rgba(255,255,255,0.95)");
    ellipse(ctx, 118, 70, 24, 13, "rgba(255,255,255,0.9)");
  } else cloud(ctx, 150, 62, 1.0, "rgba(255,255,255,0.95)");
  cloud(ctx, 330, 44, 0.75, "rgba(255,255,255,0.92)");
  cloud(ctx, 470, 150, 0.6, "rgba(255,255,255,0.85)");
  bird(ctx, 250, 82, 0.9, "#3d5a6c");
  bird(ctx, 292, 104, 0.7, "#3d5a6c");
  bird(ctx, 214, 112, 0.65, "#527a8c");

  // Rolling hills
  poly(ctx, [[0, 268], [140, 216], [300, 248], [440, 212], [560, 244], [560, 420], [0, 420]], "#8fce6e");
  poly(ctx, [[0, 310], [180, 272], [380, 300], [560, 278], [560, 420], [0, 420]], "#6ab04c");
  speckle(ctx, rng, 0, 250, 560, 160, 90, ["rgba(255,255,255,0.35)", "rgba(60,120,50,0.35)", "#ffd93d"], 2);

  // Windmill (right hill)
  poly(ctx, [[466, 252], [478, 128], [498, 128], [510, 252]], "#e8dcc4");
  poly(ctx, [[462, 132], [488, 104], [514, 132]], "#8c5a3a");
  windowPane(ctx, 480, 176, 16, 22, false, "#7a5a48");
  roundRect(ctx, 478, 218, 20, 34, 9, "#7a4f28");
  const bladeTurn = A("f-windmill") ? 0.78 : 0.2;
  for (let i = 0; i < 4; i++) {
    const a = bladeTurn + (i / 4) * Math.PI * 2;
    const tipX = 486 + Math.cos(a) * 52, tipY = 96 + Math.sin(a) * 52;
    const sideX = 486 + Math.cos(a + 0.32) * 44, sideY = 96 + Math.sin(a + 0.32) * 44;
    poly(ctx, [[486, 96], [tipX, tipY], [sideX, sideY]], "#fdf6e3");
    line(ctx, 486, 96, tipX, tipY, "#8c5a3a", 3.4);
  }
  circle(ctx, 486, 96, 8, "#8c5a3a");
  circle(ctx, 486, 96, 3.6, "#ffd166");

  // Barn (left)
  roundRect(ctx, 36, 196, 184, 118, 6, "#c0392b");
  for (let x = 52; x < 220; x += 24) line(ctx, x, 200, x, 310, "rgba(120,30,25,0.5)", 3);
  poly(ctx, [[24, 202], [128, 128], [232, 202]], "#7d3b2e");
  poly(ctx, [[44, 196], [128, 140], [212, 196]], "#8c4636");
  roundRect(ctx, 104, 150, 48, 44, 5, "#fdf6e3");
  line(ctx, 104, 150, 152, 194, "#c0392b", 6);
  line(ctx, 152, 150, 104, 194, "#c0392b", 6);
  ctx.strokeStyle = "#fdf6e3"; ctx.lineWidth = 5;
  ctx.strokeRect(104, 150, 48, 44);
  // Big barn door with brace
  roundRect(ctx, 84, 216, 88, 98, 5, "#a93226");
  ctx.strokeStyle = "#fdf6e3"; ctx.lineWidth = 6;
  ctx.strokeRect(88, 220, 80, 90);
  line(ctx, 128, 220, 128, 310, "#fdf6e3", 6);
  if (A("f-barn-door")) {
    line(ctx, 92, 224, 124, 306, "#fdf6e3", 7);
    line(ctx, 164, 224, 132, 306, "#fdf6e3", 7);
  } else {
    line(ctx, 92, 306, 124, 224, "#fdf6e3", 7);
    line(ctx, 164, 306, 132, 224, "#fdf6e3", 7);
  }
  windowPane(ctx, 48, 222, 24, 28, true, "#7d2a20");
  windowPane(ctx, 186, 222, 24, 28, false, "#7d2a20");
  signBoard(ctx, 128, 206, 122, 24, "#fdf6e3", "#7d2a20");
  text(ctx, "PUDDLEDUCK FARM", 128, 206, 12, "#7d2a20");
  // Silo
  roundRect(ctx, 228, 168, 42, 146, 8, "#c9d4dc");
  ellipse(ctx, 249, 168, 21, 14, "#8fa3b8");
  for (let y = 196; y < 310; y += 26) line(ctx, 230, y, 268, y, "rgba(110,130,150,0.6)", 3);
  line(ctx, 249, 182, 249, 312, "rgba(110,130,150,0.5)", 3);

  // Fence across the middle (one rail may vanish)
  const fenceRun = (x1, x2, y, skipIndex) => {
    line(ctx, x1, y, x2, y, "#8c6a48", 6);
    line(ctx, x1, y + 20, x2, y + 20, "#8c6a48", 6);
    let i = 0;
    for (let x = x1; x <= x2; x += 42, i++) {
      if (i === skipIndex) continue;
      roundRect(ctx, x - 4, y - 14, 9, 52, 4, "#a97e52");
      poly(ctx, [[x - 5, y - 14], [x, y - 22], [x + 6, y - 14]], "#a97e52");
    }
  };
  fenceRun(276, 548, 268, -1);
  if (A("f-fence")) {
    // redraw a gap: paint grass over one rail section, keep posts
    roundRect(ctx, 238, 260, 52, 14, 6, "#6ab04c");
  }
  fenceRun(8, 240, 292, -1);
  // The f-fence difference sits on the left run near x=262: add a short run
  line(ctx, 240, 268, 292, 268, "#8c6a48", 6);
  if (!A("f-fence")) line(ctx, 240, 288, 292, 288, "#8c6a48", 6);
  else line(ctx, 240, 288, 292, 288, "rgba(106,176,76,0.0)", 6);

  // Sunflower patch
  sunflower(ctx, 300, 190, 1.0, !A("f-sunflower"));
  sunflower(ctx, 254, 226, 0.78, true);
  sunflower(ctx, 378, 226, 0.84, true);
  sunflower(ctx, 52, 330, 0.72, true);
  sunflower(ctx, 530, 300, 0.66, true);

  // Scarecrow
  line(ctx, 330, 268, 330, 366, "#7a5a38", 7);
  line(ctx, 292, 300, 368, 292, "#7a5a38", 6);
  poly(ctx, [[306, 288], [354, 288], [362, 340], [298, 340]], "#e8913a");
  for (let i = 0; i < 4; i++) line(ctx, 304 + i * 16, 292, 302 + i * 17, 338, "rgba(160,90,30,0.6)", 4);
  circle(ctx, 330, 272, 17, "#f4d8a8");
  circle(ctx, 324, 270, 2.4, "#3d2a14");
  circle(ctx, 336, 270, 2.4, "#3d2a14");
  curve(ctx, [[323, 278], [330, 283], [337, 278]], "#3d2a14", 2.4);
  const hat = A("f-scarecrow-hat") ? "#7d5ac4" : "#ffd93d";
  ellipse(ctx, 330, 258, 30, 8, hat);
  roundRect(ctx, 314, 232, 32, 28, 8, hat);
  roundRect(ctx, 314, 252, 32, 8, 3, "#c95d4e");
  for (const hx of [292, 368]) for (let i = 0; i < 4; i++)
    line(ctx, hx, hx < 330 ? 300 : 292, hx + (hx < 330 ? -12 : 12), (hx < 330 ? 300 : 292) + (i - 1.5) * 6, "#e8c96a", 3);
  bird(ctx, 368, 282, 0.8, "#3d3f58");

  // Cow (right)
  ellipse(ctx, 430, 308, 52, 34, "#fdf6ec");
  circle(ctx, 484, 292, 21, "#fdf6ec");
  ellipse(ctx, 496, 302, 15, 11, "#f4b8c4");
  circle(ctx, 491, 302, 2.6, "#c97f92"); circle(ctx, 501, 302, 2.6, "#c97f92");
  circle(ctx, 482, 288, 3, "#263238");
  ellipse(ctx, 466, 276, 11, 6, "#f4b8c4", -0.5);
  poly(ctx, [[472, 274], [464, 260], [478, 266]], "#e8dcc4");
  if (!A("f-cow-spot")) ellipse(ctx, 414, 300, 19, 14, "#5a4632", 0.4);
  ellipse(ctx, 448, 322, 15, 11, "#5a4632", -0.3);
  ellipse(ctx, 398, 326, 11, 8, "#8c6a48", 0.3);
  for (const lx of [398, 420, 448, 466]) {
    roundRect(ctx, lx, 332, 11, 34, 5, "#f4ead8");
    roundRect(ctx, lx, 358, 11, 9, 4, "#5a4632");
  }
  ellipse(ctx, 432, 340, 17, 11, "#f4b8c4");
  curve(ctx, [[380, 292], [366, 322], [372, 348]], "#e8dcc4", 6);
  circle(ctx, 372, 352, 7, "#5a4632");
  circle(ctx, 484, 316, 8, "#ffd166");
  text(ctx, "♪", 516, 268, 22, "#7d5a8c");

  // Tractor (centre-left foreground)
  roundRect(ctx, 178, 296, 74, 40, 10, "#3f9e4d");
  roundRect(ctx, 196, 258, 46, 46, 9, "#57b04e");
  roundRect(ctx, 204, 266, 30, 28, 6, "#bdeaf7");
  line(ctx, 219, 266, 219, 294, "#3f7d3a", 4);
  roundRect(ctx, 244, 308, 34, 26, 8, "#2e7d3a");
  circle(ctx, 272, 316, 6, "#ffd98a");
  line(ctx, 254, 308, 254, 282, "#37474f", 7);
  circle(ctx, 254, 278, 6, "rgba(200,210,220,0.8)");
  circle(ctx, 260, 264, 8, "rgba(200,210,220,0.6)");
  const wheelR = A("f-tractor-wheel") ? 21 : 31;
  circle(ctx, 218, 356 - (31 - wheelR), wheelR, "#37474f");
  circle(ctx, 218, 356 - (31 - wheelR), wheelR * 0.55, "#8fa3b8");
  circle(ctx, 218, 356 - (31 - wheelR), wheelR * 0.24, "#ffd166");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, 218 + Math.cos(a) * wheelR * 0.55, 356 - (31 - wheelR) + Math.sin(a) * wheelR * 0.55,
      218 + Math.cos(a) * wheelR * 0.92, 356 - (31 - wheelR) + Math.sin(a) * wheelR * 0.92, "#263238", 5);
  }
  circle(ctx, 272, 362, 19, "#37474f");
  circle(ctx, 272, 362, 10, "#8fa3b8");
  circle(ctx, 272, 362, 4.4, "#ffd166");

  // Yard: hens, duck pond, apple barrel, hay
  if (!A("f-chicken")) hen(ctx, 92, 368, 1.0, "#fdf6ec");
  hen(ctx, 140, 386, 0.85, "#f4c98a");
  hen(ctx, 46, 392, 0.8, "#e8a95c");
  for (let i = 0; i < 8; i++) circle(ctx, 70 + rng() * 110, 392 + rng() * 16, 2.6, "#ffd93d");
  ellipse(ctx, 392, 394, 62, 17, "#7fd0e8");
  ellipse(ctx, 392, 390, 62, 17, "#a8e2f2");
  ellipse(ctx, 380, 388, 17, 11, "#fdf6ec");
  circle(ctx, 396, 380, 9, "#fdf6ec");
  ellipse(ctx, 407, 383, 8, 4.4, "#ffb703");
  circle(ctx, 398, 378, 2, "#263238");
  ellipse(ctx, 428, 392, 12, 8, "#ffe98a");
  circle(ctx, 438, 386, 6.4, "#ffe98a");
  ellipse(ctx, 447, 389, 6, 3.4, "#ffb703");
  // Apple barrel (right foreground)
  ellipse(ctx, 500, 344, 26, 34, "#a9743f");
  ellipse(ctx, 500, 314, 24, 9, "#8c5f36");
  line(ctx, 476, 332, 524, 332, "#5a4632", 5);
  line(ctx, 476, 356, 524, 356, "#5a4632", 5);
  const fruit = A("f-apples") ? "#ffb703" : "#e8546d";
  for (let i = 0; i < 6; i++) {
    const x = 482 + (i % 3) * 17, y = 308 - Math.floor(i / 3) * 12;
    circle(ctx, x, y, 10, fruit);
    ellipse(ctx, x + 5, y - 10, 6, 3.4, "#4e9e4a", -0.6);
    circle(ctx, x - 3, y - 3, 2.6, "rgba(255,255,255,0.6)");
  }
  // Hay bale + tree + path
  circle(ctx, 316, 382, 26, "#f4d06a");
  ctx.strokeStyle = "#d8a83a"; ctx.lineWidth = 4;
  for (const r of [19, 12, 5]) { ctx.beginPath(); ctx.arc(316, 382, r, 0, Math.PI * 2); ctx.stroke(); }
  roundTree(ctx, 540, 268, 30, "#3f7d3a", "#57b04e");
  for (let i = 0; i < 7; i++) circle(ctx, 522 + rng() * 36, 196 + rng() * 36, 4.4, "#e8546d");
  poly(ctx, [[120, 420], [168, 420], [150, 330], [128, 330]], "rgba(232,214,180,0.75)");
  grassTufts(ctx, rng, 0, 384, 560, 60, "#4e9e4a");
  for (let i = 0; i < 14; i++) flower(ctx, 20 + rng() * 520, 356 + rng() * 54, ["#ff8fab", "#ffd166", "#fff"][i % 3], "#ffb703", 4.4);
  vignette(ctx, 560, 420);
}

export function paintAuroraObservatory(ctx, alt) {
  const A = (id) => alt.has(id);
  const rng = makeRng(62015);
  verticalGradient(ctx, 0, 0, 560, 420, [[0, "#081426"], [0.45, "#12294a"], [0.75, "#1d3d63"], [1, "#2c527a"]]);
  for (let i = 0; i < 150; i++) {
    const x = rng() * 560, y = rng() * 260;
    circle(ctx, x, y, 0.7 + rng() * 1.7, `rgba(255,250,230,${0.35 + rng() * 0.65})`);
  }
  // Aurora ribbons
  const ribbon = (offset, colour, alpha) => {
    ctx.fillStyle = colour;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(-20, 92 + offset);
    for (let x = -20; x <= 580; x += 40) {
      ctx.lineTo(x, 58 + offset + Math.sin((x + offset * 7) / 95) * 30);
    }
    for (let x = 580; x >= -20; x -= 40) {
      ctx.lineTo(x, 116 + offset + Math.sin((x + offset * 7) / 95) * 30);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  };
  ribbon(0, A("a-aurora") ? "#b388ff" : "#3ddc97", 0.34);
  ribbon(34, "#54b9e8", 0.26);
  ribbon(-30, "#8be0d4", 0.22);
  for (let i = 0; i < 40; i++) {
    const x = rng() * 560;
    line(ctx, x, 44 + Math.sin(x / 95) * 26, x + 4, 96 + Math.sin(x / 95) * 26, "rgba(140,255,205,0.20)", 5);
  }
  // Moon + constellation
  glow(ctx, 516, 52, 52, "rgba(240,248,255,0.4)");
  circle(ctx, 516, 52, 20, "#eef4fb");
  circle(ctx, 509, 46, 4, "#d4e0ec"); circle(ctx, 523, 60, 3.2, "#d4e0ec");
  const constellation = [[204, 86], [226, 62], [252, 78], [272, 52], [292, 74]];
  for (let i = 0; i < constellation.length - 1; i++)
    line(ctx, constellation[i][0], constellation[i][1], constellation[i + 1][0], constellation[i + 1][1], "rgba(255,240,200,0.55)", 1.8);
  for (const [x, y] of constellation) { star(ctx, x, y, 6, "#ffe9a8"); }
  if (A("a-constellation")) {
    line(ctx, 238, 72, 252, 78, "rgba(255,240,200,0.55)", 1.8);
    star(ctx, 238, 72, 8, "#ffd166");
    sparkle(ctx, 238, 72, 15, "rgba(255,209,102,0.6)");
  }
  // Far snowy ridge
  poly(ctx, [[0, 268], [90, 208], [180, 248], [280, 200], [380, 244], [470, 206], [560, 250], [560, 420], [0, 420]], "#31567e");
  poly(ctx, [[62, 224], [90, 208], [120, 226], [102, 232], [90, 224], [76, 232]], "#eaf4fc");
  poly(ctx, [[252, 216], [280, 200], [310, 218], [292, 224], [280, 216], [266, 224]], "#eaf4fc");
  poly(ctx, [[444, 220], [470, 206], [498, 222], [482, 228], [470, 220], [456, 228]], "#eaf4fc");
  // Snow ground
  verticalGradient(ctx, 0, 292, 560, 128, [[0, "#dceefb"], [1, "#b9d4ee"]]);
  ellipse(ctx, 120, 330, 150, 34, "rgba(255,255,255,0.65)");
  ellipse(ctx, 450, 356, 160, 40, "rgba(255,255,255,0.55)");
  speckle(ctx, rng, 0, 300, 560, 114, 80, ["rgba(255,255,255,0.9)", "rgba(150,190,230,0.5)"], 1.8);

  // Observatory dome + telescope (right-centre)
  roundRect(ctx, 322, 216, 150, 96, 8, "#e8eef4");
  for (let x = 340; x < 470; x += 26) line(ctx, x, 220, x, 308, "rgba(140,165,190,0.55)", 3);
  ctx.fillStyle = "#f4f8fc";
  ctx.beginPath();
  ctx.ellipse(397, 218, 82, 66, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(140,165,190,0.7)"; ctx.lineWidth = 3;
  for (const dx of [-52, -26, 0, 26, 52]) {
    ctx.beginPath();
    ctx.ellipse(397 + dx * 0.4, 218, Math.abs(82 - Math.abs(dx) * 1.1), 66, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  poly(ctx, [[382, 218], [392, 150], [420, 146], [416, 218]], "#1d2c44");
  const tilt = A("a-telescope") ? -0.52 : -0.86;
  ctx.save();
  ctx.translate(398, 196);
  ctx.rotate(tilt);
  roundRect(ctx, -13, -86, 26, 92, 11, "#c9973f");
  roundRect(ctx, -16, -92, 32, 18, 8, "#8c5f1e");
  roundRect(ctx, -10, -40, 20, 12, 5, "#8c5f1e");
  circle(ctx, 0, -84, 8, "#bdeaf7");
  ctx.restore();
  circle(ctx, 398, 198, 11, "#5a6d84");
  line(ctx, 398, 206, 378, 238, "#5a6d84", 7);
  line(ctx, 398, 206, 420, 238, "#5a6d84", 7);
  windowPane(ctx, 344, 244, 26, 32, true, "#5a6d84");
  roundRect(ctx, 428, 252, 30, 60, 13, "#5a7d9e");
  circle(ctx, 450, 284, 3, "#ffd166");
  signBoard(ctx, 330, 250, 120, 34, "#fdf6e3", "#33506b");
  text(ctx, A("a-sign") ? "OBSERVAT0RY" : "OBSERVATORY", 330, 250, 12, "#33506b");
  line(ctx, 330, 267, 330, 296, "#5a4632", 6);

  // Cabin (left)
  roundRect(ctx, 62, 252, 150, 88, 6, "#7a4f36");
  for (let y = 266; y < 338; y += 16) line(ctx, 64, y, 210, y, "rgba(60,36,20,0.55)", 3.4);
  poly(ctx, [[48, 258], [137, 196], [226, 258]], "#5d3a26");
  poly(ctx, [[58, 252], [137, 202], [216, 252], [196, 252], [137, 216], [78, 252]], "#eef6fd");
  roundRect(ctx, 178, 212, 18, 38, 4, "#8c6a5a");
  for (let i = 0; i < 4; i++) circle(ctx, 187 + i * 5, 202 - i * 13, 7 + i * 3, "rgba(235,242,250,0.65)");
  windowPane(ctx, 138, 278, 26, 28, !A("a-window"), "#4a2f1e");
  windowPane(ctx, 78, 278, 24, 28, true, "#4a2f1e");
  roundRect(ctx, 108, 286, 24, 54, 10, "#4e8c7d");
  circle(ctx, 126, 314, 2.8, "#ffd166");
  ellipse(ctx, 120, 306, 7, 9, "none");
  ctx.strokeStyle = "#3fae6d"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(120, 304, 8, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, 120, 296, 3, "#e8546d"); circle(ctx, 112, 308, 3, "#ffd166"); circle(ctx, 128, 308, 3, "#ff8fab");
  stringLights(ctx, 56, 262, 218, 262, 16, ["#ffd166", "#ff8fab", "#8be0d4"], 9);

  // Pines with snow
  pineTree(ctx, 36, 330, 150, "#1f4d3f", "#2e6b52", "rgba(240,248,255,0.9)");
  pineTree(ctx, 244, 322, 118, "#1f4d3f", "#2e6b52", "rgba(240,248,255,0.9)");
  pineTree(ctx, 500, 330, 168, "#1a4236", "#275e48", "rgba(240,248,255,0.92)");
  pineTree(ctx, 540, 316, 110, "#1f4d3f", "#2e6b52", "rgba(240,248,255,0.9)");
  if (A("a-ornament")) {
    circle(ctx, 500, 252, 9, "#e8546d");
    circle(ctx, 497, 249, 3, "rgba(255,255,255,0.8)");
    star(ctx, 500, 236, 7, "#ffd166");
  }
  // Owl on a branch (left pine)
  line(ctx, 60, 168, 122, 156, "#4a3527", 7);
  if (!A("a-owl")) {
    ellipse(ctx, 96, 140, 16, 20, "#8c6a48");
    circle(ctx, 96, 124, 14, "#a97e52");
    poly(ctx, [[84, 114], [86, 102], [94, 112]], "#8c6a48");
    poly(ctx, [[108, 114], [106, 102], [98, 112]], "#8c6a48");
    circle(ctx, 90, 124, 6.4, "#fdf6e3"); circle(ctx, 102, 124, 6.4, "#fdf6e3");
    circle(ctx, 90, 124, 3.2, "#263238"); circle(ctx, 102, 124, 3.2, "#263238");
    poly(ctx, [[92, 130], [100, 130], [96, 136]], "#ffb703");
    ellipse(ctx, 96, 146, 10, 12, "#e8d8b8");
    for (let i = 0; i < 3; i++) curve(ctx, [[89, 140 + i * 7], [96, 144 + i * 7], [103, 140 + i * 7]], "#b89a6a", 2);
  }
  // Path + lantern
  poly(ctx, [[238, 420], [330, 420], [292, 322], [262, 322]], "rgba(190,215,240,0.8)");
  for (let i = 0; i < 6; i++) ellipse(ctx, 268 + (i % 2) * 22, 336 + i * 14, 10, 4.4, "rgba(140,180,220,0.55)");
  line(ctx, 262, 352, 262, 306, "#4a3527", 6);
  if (!A("a-lantern")) lantern(ctx, 262, 292, 14, "#ffd98a", "#4a3527");
  else {
    roundRect(ctx, 250, 278, 24, 30, 6, "#33506b");
    line(ctx, 254, 284, 270, 302, "rgba(255,255,255,0.4)", 3);
  }
  lantern(ctx, 350, 366, 11, "#ff8fab", "#4a3527");
  // Sled (left foreground)
  const sled = A("a-sled") ? "#3f9e94" : "#d84f4f";
  curve(ctx, [[48, 390], [140, 390], [152, 376]], "#8c6a48", 6);
  for (let i = 0; i < 4; i++) roundRect(ctx, 56 + i * 24, 362, 18, 8, 4, sled);
  line(ctx, 64, 370, 60, 390, "#8c6a48", 5);
  line(ctx, 128, 370, 132, 390, "#8c6a48", 5);
  roundRect(ctx, 78, 338, 44, 26, 7, "#7d5ac4");
  roundRect(ctx, 78, 348, 44, 7, 3, "#ffd166");
  curve(ctx, [[140, 380], [168, 368], [188, 378]], "#c0392b", 3.4);
  // Snowman
  circle(ctx, 196, 382, 24, "#f4f9fd");
  circle(ctx, 196, 344, 17, "#f4f9fd");
  circle(ctx, 196, 318, 12.4, "#fbfdfe");
  circle(ctx, 191, 315, 2, "#263238"); circle(ctx, 201, 315, 2, "#263238");
  poly(ctx, [[196, 318], [214, 322], [196, 324]], "#ff8c42");
  roundRect(ctx, 182, 326, 28, 8, 4, "#e8546d");
  roundRect(ctx, 202, 332, 8, 20, 4, "#e8546d");
  circle(ctx, 196, 344, 2.8, "#33506b"); circle(ctx, 196, 356, 2.8, "#33506b");
  line(ctx, 180, 340, 156, 322, "#6a4632", 4.4);
  line(ctx, 212, 340, 236, 326, "#6a4632", 4.4);
  // Fox (right foreground)
  ellipse(ctx, 452, 368, 30, 19, "#e8913a");
  circle(ctx, 482, 350, 16, "#e8913a");
  poly(ctx, [[470, 340], [468, 322], [480, 334]], "#e8913a");
  poly(ctx, [[486, 336], [492, 320], [496, 338]], "#e8913a");
  poly(ctx, [[472, 326], [470, 320], [478, 330]], "#3d2a14");
  ellipse(ctx, 494, 358, 11, 8, "#fdf0d8");
  circle(ctx, 502, 356, 3.4, "#263238");
  circle(ctx, 484, 348, 2.6, "#263238");
  curve(ctx, [[424, 362], [398, 352], [392, 376]], "#e8913a", 13);
  circle(ctx, 394, 374, 9, "#fdf0d8");
  for (const lx of [436, 466]) {
    roundRect(ctx, lx, 380, 10, 24, 5, "#d87f2e");
    ellipse(ctx, lx + 7, 406, 9, 4.4, "#3d2a14");
  }
  const foxScarf = A("a-fox-scarf") ? "#54b9e8" : "#e8546d";
  roundRect(ctx, 466, 360, 26, 9, 4, foxScarf);
  roundRect(ctx, 482, 366, 9, 20, 4, foxScarf);
  ellipse(ctx, 452, 410, 46, 7, "rgba(120,165,215,0.5)");
  // Falling snow
  for (let i = 0; i < 70; i++) circle(ctx, rng() * 560, rng() * 420, 1.4 + rng() * 2.2, "rgba(255,255,255,0.85)");
  sparkle(ctx, 150, 120, 7, "#fff3d6");
  sparkle(ctx, 420, 90, 6, "#fff3d6");
  vignette(ctx, 560, 420);
}
