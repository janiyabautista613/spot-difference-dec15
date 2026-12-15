// Twinlight Tales logic tests — run with: node --test tests/
import assert from "node:assert/strict";
import test from "node:test";
import { DIFFICULTIES, PICTURE_H, PICTURE_W, SCENES, totalDifferences } from "../game/src/scenes-data.js";
import {
  applyFind, applyHint, applyMistake, findPoints, finishBonus, formatClock,
  hintReady, mergeProgress, nearestDifference, starsFor, unlockedSceneCount,
} from "../game/src/scoring-and-progress.js";
import { paintPanel } from "../game/src/paint-scenes.js";

test("catalogue has six chapters and 54 differences", () => {
  assert.equal(SCENES.length, 6);
  assert.equal(totalDifferences(), 54);
  assert.deepEqual(SCENES.map((s) => s.differences.length), [8, 8, 9, 9, 10, 10]);
});

test("every difference is in bounds with a fair radius and unique id", () => {
  const seen = new Set();
  for (const scene of SCENES) {
    for (const d of scene.differences) {
      assert.ok(!seen.has(d.id), `duplicate id ${d.id}`);
      seen.add(d.id);
      assert.ok(d.x >= 20 && d.x <= PICTURE_W - 20, `${d.id} x in bounds`);
      assert.ok(d.y >= 20 && d.y <= PICTURE_H - 20, `${d.id} y in bounds`);
      assert.ok(d.r >= 26 && d.r <= 48, `${d.id} radius fair`);
      assert.ok(d.label.length > 12, `${d.id} has a reveal label`);
    }
  }
});

test("difference click circles do not overlap within a chapter", () => {
  for (const scene of SCENES) {
    const ds = scene.differences;
    for (let i = 0; i < ds.length; i++) {
      for (let j = i + 1; j < ds.length; j++) {
        const dist = Math.hypot(ds[i].x - ds[j].x, ds[i].y - ds[j].y);
        assert.ok(dist > (ds[i].r + ds[j].r) * 0.82,
          `${scene.id}: ${ds[i].id} too close to ${ds[j].id} (${dist.toFixed(0)})`);
      }
    }
  }
});

test("each chapter mixes difference kinds", () => {
  for (const scene of SCENES) {
    const kinds = new Set(scene.differences.map((d) => d.kind));
    assert.ok(kinds.size >= 4, `${scene.id} has ${kinds.size} kinds`);
  }
});

test("every chapter painter runs for both twins without throwing", () => {
  const gradient = { addColorStop() {} };
  const calls = [];
  const ctx = new Proxy({}, {
    get: (target, key) => {
      if (key === "createLinearGradient" || key === "createRadialGradient") return () => gradient;
      if (key in target) return target[key];
      return (...args) => { calls.push([key, ...args]); };
    },
    set: (target, key, value) => { target[key] = value; return true; },
  });
  for (const scene of SCENES) {
    calls.length = 0;
    paintPanel(ctx, scene, false);
    const originalCalls = calls.length;
    calls.length = 0;
    paintPanel(ctx, scene, true);
    assert.ok(originalCalls > 400, `${scene.id} paints a dense scene (${originalCalls} calls)`);
    assert.ok(calls.length > 400, `${scene.id} twin paints a dense scene`);
  }
});

test("difficulties are ordered cozy, classic, blitz", () => {
  assert.deepEqual(DIFFICULTIES.map((d) => d.id), ["cozy", "classic", "blitz"]);
  assert.ok(DIFFICULTIES[0].seconds > DIFFICULTIES[1].seconds);
  assert.ok(DIFFICULTIES[1].seconds > DIFFICULTIES[2].seconds);
  assert.ok(DIFFICULTIES[2].mistakeSeconds > DIFFICULTIES[0].mistakeSeconds);
});

test("streak scoring grows and caps", () => {
  assert.equal(findPoints(0, 120), 200);
  assert.equal(findPoints(3, 120), 320);
  assert.equal(findPoints(99, 120), 200 + 8 * 40);
  assert.equal(findPoints(0, 20), 250); // hurry bonus under 30s
  let s = { score: 0, streak: 0, bestStreak: 0 };
  s = applyFind(s, 120);
  s = applyFind(s, 120);
  assert.equal(s.score, 200 + 240);
  assert.equal(s.bestStreak, 2);
});

test("mistakes and hints cost points, never below zero", () => {
  assert.equal(applyMistake({ score: 30, streak: 4, mistakes: 0 }).score, 0);
  const m = applyMistake({ score: 500, streak: 4, mistakes: 1 });
  assert.deepEqual([m.score, m.streak, m.mistakes], [440, 0, 2]);
  const h = applyHint({ score: 500, hintsLeft: 2, hintsUsed: 1 });
  assert.deepEqual([h.score, h.hintsLeft, h.hintsUsed], [380, 1, 2]);
});

test("finish bonus and stars reward clean fast play", () => {
  assert.equal(finishBonus(60, 0, 0), 240 + 500 + 250);
  assert.equal(finishBonus(60, 2, 1), 240);
  assert.equal(starsFor(8, 8, 0, 0, 90, true), 3);
  assert.equal(starsFor(8, 8, 2, 1, 40, true), 2);
  assert.equal(starsFor(8, 8, 6, 3, 5, true), 1);
  assert.equal(starsFor(5, 8, 0, 0, 0, false), 0);
});

test("hint cooldown and hit testing", () => {
  assert.equal(hintReady(20000, 0, 2), true);
  assert.equal(hintReady(5000, 0, 2), false);
  assert.equal(hintReady(99999, 0, 0), false);
  const ds = SCENES[0].differences;
  const target = ds[0];
  assert.equal(nearestDifference(ds, new Set(), target.x + 5, target.y).id, target.id);
  assert.equal(nearestDifference(ds, new Set([target.id]), target.x, target.y), null);
  assert.equal(nearestDifference(ds, new Set(), 280, 400), null);
});

test("clock formatting and progress merging", () => {
  assert.equal(formatClock(240), "4:00");
  assert.equal(formatClock(167), "2:47");
  assert.equal(formatClock(9.2), "0:10");
  assert.equal(formatClock(-5), "0:00");
  let p = mergeProgress({}, "lantern-harbor", { stars: 2, score: 900, secondsLeft: 40, won: true });
  p = mergeProgress(p, "lantern-harbor", { stars: 1, score: 1200, secondsLeft: 10, won: true });
  assert.deepEqual(p["lantern-harbor"], { stars: 2, bestScore: 1200, bestSecondsLeft: 40, wins: 2 });
  const ids = SCENES.map((s) => s.id);
  assert.equal(unlockedSceneCount({}, ids), 1);
  assert.equal(unlockedSceneCount(p, ids), 2);
});
