// Scene painter registry: maps each chapter id to its painter and
// renders a panel (original or altered twin) into any canvas context.

import { paintBakeryLane, paintLanternHarbor } from "./paint-harbor-and-bakery.js";
import { paintConservatory, paintNightMarket } from "./paint-conservatory-and-market.js";
import { paintAuroraObservatory, paintPuddleduckFarm } from "./paint-farm-and-observatory.js";
import { PICTURE_H, PICTURE_W } from "./scenes-data.js";

export const PAINTERS = {
  "lantern-harbor": paintLanternHarbor,
  "bakery-lane": paintBakeryLane,
  "conservatory": paintConservatory,
  "night-market": paintNightMarket,
  "puddleduck-farm": paintPuddleduckFarm,
  "aurora-observatory": paintAuroraObservatory,
};

export function paintPanel(ctx, scene, altered) {
  const ids = altered ? new Set(scene.differences.map((d) => d.id)) : new Set();
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, PICTURE_W, PICTURE_H);
  ctx.clip();
  PAINTERS[scene.id](ctx, ids);
  ctx.restore();
}

export function paintThumbnail(canvas, scene) {
  const ctx = canvas.getContext("2d");
  const scaleX = canvas.width / PICTURE_W;
  const scaleY = canvas.height / PICTURE_H;
  ctx.save();
  ctx.scale(scaleX, scaleY);
  paintPanel(ctx, scene, false);
  ctx.restore();
}
