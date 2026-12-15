// Twinlight Tales — game controller.
// Owns state, input (mouse + keyboard reticle), the timer, markers,
// particles, the magnifier lens, overlays (chapter map / how-to / pause /
// chapter end) and localStorage progress. Painting lives in paint-*.js,
// rules in scoring-and-progress.js, sound in audio-synth.js.

import { DIFFICULTIES, PICTURE_H, PICTURE_W, SCENES } from "./scenes-data.js";
import { paintPanel, paintThumbnail } from "./paint-scenes.js";
import {
  alreadyFoundAt, applyFind, applyHint, applyMistake, finishBonus, formatClock,
  hintReady, mergeProgress, nearestDifference, starsFor, unlockedSceneCount,
} from "./scoring-and-progress.js";
import { SoundBank } from "./audio-synth.js";

const $ = (id) => document.getElementById(id);
const SCALE = 2; // canvases are 1120x840, pictures are 560x420 logical

const els = {
  scenePlace: $("scene-place"), sceneName: $("scene-name"), sceneStory: $("scene-story"),
  remainingNumber: $("remaining-number"), remainingBox: $("remaining-box"),
  found: $("stat-found"), timer: $("stat-timer"), timerWrap: $("stat-timer-wrap"),
  timerFill: $("timer-fill"), score: $("stat-score"), streak: $("stat-streak"),
  mistakes: $("stat-mistakes"), pips: $("progress-pips"), toast: $("toast"),
  hintBtn: $("btn-hint"), hintCount: $("hint-count"), lensBtn: $("btn-lens"),
  best: $("best-score"), overlay: $("overlay"), overlayContent: $("overlay-content"),
  difficulty: $("difficulty"),
};
const panels = [
  { canvas: $("canvas-left"), lens: $("lens-left"), wrap: $("panel-left").querySelector(".canvas-wrap"), altered: false },
  { canvas: $("canvas-right"), lens: $("lens-right"), wrap: $("panel-right").querySelector(".canvas-wrap"), altered: true },
];
for (const p of panels) {
  p.ctx = p.canvas.getContext("2d");
  p.base = document.createElement("canvas");
  p.base.width = PICTURE_W * SCALE;
  p.base.height = PICTURE_H * SCALE;
}

const sound = new SoundBank();
const params = new URLSearchParams(location.search);
const demoMode = params.has("demo");

const store = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};
let progress = store.read("twinlight-progress", {});
let settings = store.read("twinlight-settings", { muted: false, reducedMotion: false });

const state = {
  sceneIndex: 0,
  scene: SCENES[0],
  difficulty: DIFFICULTIES[1],
  foundIds: new Set(),
  foundOrder: [],
  score: 0, streak: 0, bestStreak: 0, mistakes: 0,
  hintsLeft: 3, hintsUsed: 0, lastHintMs: -99999,
  secondsLeft: 240, playing: false, paused: false, over: false, won: false,
  hintTarget: null, hintUntil: 0,
  mistakeMark: null, floaters: [], particles: [],
  reticle: { panel: 0, x: PICTURE_W / 2, y: PICTURE_H / 2, visible: false },
  lensOn: false, lastTickSecond: -1, endAt: 0,
};

function toast(message, kind = "") {
  els.toast.textContent = message;
  els.toast.className = kind;
}

function paintBases() {
  for (const p of panels) {
    const ctx = p.base.getContext("2d");
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    paintPanel(ctx, state.scene, p.altered);
  }
}

function buildPips() {
  els.pips.innerHTML = "";
  state.scene.differences.forEach((d, i) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.foundIds.has(d.id) ? " found" : "");
    pip.textContent = "✓";
    pip.title = `Difference ${i + 1}`;
    els.pips.appendChild(pip);
  });
}

function refreshHud() {
  const total = state.scene.differences.length;
  const remaining = total - state.foundIds.size;
  els.scenePlace.textContent = state.scene.place;
  els.sceneName.textContent = state.scene.name;
  els.sceneStory.textContent = state.scene.story;
  els.remainingNumber.textContent = String(remaining);
  els.found.textContent = `${state.foundIds.size} / ${total}`;
  els.timer.textContent = formatClock(state.secondsLeft);
  els.timerFill.style.width = `${Math.max(0, Math.min(100, (state.secondsLeft / state.difficulty.seconds) * 100))}%`;
  els.timerWrap.classList.toggle("danger", state.playing && state.secondsLeft <= 30);
  els.score.textContent = state.score.toLocaleString("en-US");
  els.streak.textContent = state.streak >= 2 ? `×${state.streak} streak` : "—";
  els.streak.classList.toggle("hot", state.streak >= 3);
  els.mistakes.textContent = String(state.mistakes);
  els.hintCount.textContent = `×${state.hintsLeft}`;
  const saved = progress[state.scene.id];
  els.best.textContent = saved && saved.bestScore
    ? `Best here: ${saved.bestScore.toLocaleString("en-US")} · ${"★".repeat(saved.stars)}${"☆".repeat(3 - saved.stars)}`
    : "";
  buildPips();
}

function startScene(index, keepOverlayClosed = true) {
  state.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
  state.scene = SCENES[state.sceneIndex];
  state.foundIds = new Set();
  state.foundOrder = [];
  state.score = 0; state.streak = 0; state.bestStreak = 0; state.mistakes = 0;
  state.hintsLeft = state.difficulty.hints; state.hintsUsed = 0; state.lastHintMs = -99999;
  state.secondsLeft = state.difficulty.seconds;
  state.playing = true; state.paused = false; state.over = false; state.won = false;
  state.hintTarget = null; state.mistakeMark = null;
  state.floaters = []; state.particles = [];
  state.reticle = { panel: 0, x: PICTURE_W / 2, y: PICTURE_H / 2, visible: false };
  state.lastTickSecond = -1;
  paintBases();
  refreshHud();
  toast(`Find all ${state.scene.differences.length} differences before the lanterns dim.`);
  if (keepOverlayClosed) hideOverlay();
}

function burst(x, y, colours, count = 26) {
  if (settings.reducedMotion) return;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 150;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
      life: 0.9 + Math.random() * 0.5, age: 0,
      r: 2 + Math.random() * 3.4, colour: colours[i % colours.length],
    });
  }
}

function markAt(panelIndex, x, y) {
  if (!state.playing || state.paused || state.over) return;
  sound.ensure();
  const diffs = state.scene.differences;
  const hit = nearestDifference(diffs, state.foundIds, x, y);
  if (hit) {
    const before = { score: state.score, streak: state.streak, bestStreak: state.bestStreak };
    const after = applyFind(before, state.secondsLeft);
    state.score = after.score; state.streak = after.streak; state.bestStreak = after.bestStreak;
    state.foundIds.add(hit.id);
    state.foundOrder.push(hit.id);
    if (state.hintTarget && state.hintTarget.id === hit.id) state.hintTarget = null;
    sound.found(state.streak - 1);
    burst(hit.x, hit.y, ["#ffd166", "#3ddc97", "#ff8fab", "#fff3d6"]);
    state.floaters.push({ x: hit.x, y: hit.y - 30, text: `+${after.lastPoints}`, age: 0, colour: "#a8f4cf" });
    const remaining = diffs.length - state.foundIds.size;
    toast(remaining > 0 ? `Found: ${hit.label}. ${remaining} to go.` : `Found: ${hit.label}!`, "good");
    els.remainingBox.classList.remove("pulse");
    void els.remainingBox.offsetWidth;
    els.remainingBox.classList.add("pulse");
    refreshHud();
    if (remaining === 0) endScene(true);
    return;
  }
  if (alreadyFoundAt(diffs, state.foundIds, x, y)) {
    toast("Already found that one — keep hunting.", "");
    return;
  }
  const after = applyMistake({ score: state.score, streak: state.streak, mistakes: state.mistakes });
  state.score = after.score; state.streak = 0; state.mistakes = after.mistakes;
  state.secondsLeft = Math.max(0, state.secondsLeft - state.difficulty.mistakeSeconds);
  state.mistakeMark = { panel: panelIndex, x, y, until: performance.now() + 650 };
  state.floaters.push({ x, y: y - 22, text: `−${state.difficulty.mistakeSeconds}s`, age: 0, colour: "#ff9e9e" });
  sound.mistake();
  const wrap = panels[panelIndex].wrap;
  wrap.classList.remove("shake");
  void wrap.offsetWidth;
  wrap.classList.add("shake");
  toast(`Not there — the twins agree on that spot. −${state.difficulty.mistakeSeconds} seconds.`, "bad");
  refreshHud();
  if (state.secondsLeft <= 0) endScene(false);
}

function useHint() {
  if (!state.playing || state.paused || state.over) return;
  const now = performance.now();
  if (state.hintsLeft <= 0) { toast("No hints left in this chapter.", "bad"); return; }
  if (!hintReady(now, state.lastHintMs, state.hintsLeft)) {
    toast("The lantern needs a moment to recharge…", "");
    return;
  }
  const remaining = state.scene.differences.filter((d) => !state.foundIds.has(d.id));
  if (!remaining.length) return;
  const after = applyHint({ score: state.score, hintsLeft: state.hintsLeft, hintsUsed: state.hintsUsed });
  state.score = after.score; state.hintsLeft = after.hintsLeft; state.hintsUsed = after.hintsUsed;
  state.lastHintMs = now;
  state.hintTarget = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = now + 2600;
  sound.hint();
  toast("A lantern glows near one difference… (−120)", "");
  refreshHud();
}

function endScene(won) {
  if (state.over) return;
  state.over = true;
  state.won = won;
  state.playing = false;
  let bonus = 0;
  if (won) {
    bonus = finishBonus(state.secondsLeft, state.mistakes, state.hintsUsed);
    state.score += bonus;
    sound.win();
    for (const d of state.scene.differences) burst(d.x, d.y, ["#ffd166", "#ff6b9d", "#54b9e8"], 12);
  } else {
    sound.lose();
  }
  const stars = starsFor(state.foundIds.size, state.scene.differences.length,
    state.mistakes, state.hintsUsed, state.secondsLeft, won);
  progress = mergeProgress(progress, state.scene.id, {
    stars, score: state.score, secondsLeft: Math.floor(state.secondsLeft), won,
  });
  store.write("twinlight-progress", progress);
  refreshHud();
  setTimeout(() => showEnd(won, stars, bonus), won ? 900 : 500);
}

function showEnd(won, stars, bonus) {
  const total = state.scene.differences.length;
  const isLast = state.sceneIndex >= SCENES.length - 1;
  const list = state.scene.differences.map((d) => {
    const found = state.foundIds.has(d.id);
    return `<div><span class="${found ? "tick" : "miss"}">${found ? "✓" : "✗"}</span><span>${d.label}</span></div>`;
  }).join("");
  els.overlayContent.innerHTML = `
    <p class="overlay-kicker">${state.scene.place}</p>
    <h2 class="overlay-title">${won ? "Chapter complete!" : "The lanterns dimmed…"}</h2>
    <p class="overlay-sub">${won
      ? `Every secret of ${state.scene.name} is found. Time bonus and bonuses added: +${bonus.toLocaleString("en-US")}.`
      : `Time ran out with ${total - state.foundIds.size} difference${total - state.foundIds.size === 1 ? "" : "s"} still hiding. The missed ones are ringed in rose behind this card.`}</p>
    <div class="end-stars">${"★".repeat(stars)}<span class="dim">${"★".repeat(3 - stars)}</span></div>
    <div class="end-stats">
      <div class="end-stat"><span>Score</span><strong>${state.score.toLocaleString("en-US")}</strong></div>
      <div class="end-stat"><span>Found</span><strong>${state.foundIds.size} / ${total}</strong></div>
      <div class="end-stat"><span>Time left</span><strong>${formatClock(state.secondsLeft)}</strong></div>
      <div class="end-stat"><span>Best streak</span><strong>×${state.bestStreak}</strong></div>
      <div class="end-stat"><span>Mistakes</span><strong>${state.mistakes}</strong></div>
    </div>
    <div class="found-list">${list}</div>
    <div class="overlay-actions">
      ${won && !isLast ? `<button class="big-btn" id="ov-next" type="button">Next chapter →</button>` : ""}
      ${won && isLast ? `<button class="big-btn" id="ov-map" type="button">You finished the tale — chapter map</button>` : ""}
      <button class="big-btn ${won && !isLast ? "ghost" : ""}" id="ov-retry" type="button">${won ? "Play again" : "Try again"}</button>
      ${!won || isLast ? "" : `<button class="big-btn ghost" id="ov-map" type="button">Chapter map</button>`}
      ${!won ? `<button class="big-btn ghost" id="ov-map" type="button">Chapter map</button>` : ""}
    </div>`;
  showOverlay();
  const next = $("ov-next");
  if (next) next.addEventListener("click", () => { sound.click(); startScene(state.sceneIndex + 1); });
  $("ov-retry").addEventListener("click", () => { sound.click(); startScene(state.sceneIndex); });
  const map = $("ov-map");
  if (map) map.addEventListener("click", () => { sound.click(); showMap(); });
}

function showMap() {
  const unlocked = demoMode ? SCENES.length : unlockedSceneCount(progress, SCENES.map((s) => s.id));
  const totalStars = SCENES.reduce((n, s) => n + ((progress[s.id] || {}).stars || 0), 0);
  els.overlayContent.innerHTML = `
    <p class="overlay-kicker">Twinlight Tales</p>
    <h2 class="overlay-title">Choose a chapter</h2>
    <p class="overlay-sub">Two near-identical pictures, a handful of secrets, and a ticking lantern.
      Finish a chapter to unlock the next. Total stars: ${totalStars} / ${SCENES.length * 3}.</p>
    <div class="chapter-grid">
      ${SCENES.map((s, i) => {
        const saved = progress[s.id] || { stars: 0, bestScore: 0 };
        const locked = i >= unlocked;
        return `<button class="chapter-card" type="button" data-scene="${i}" ${locked ? "disabled" : ""}>
          <canvas width="420" height="315" data-thumb="${i}"></canvas>
          <div class="ch-place">${s.place}</div>
          <div class="ch-name">${locked ? "🔒 " : ""}${s.name}</div>
          <div class="ch-meta"><span>${s.differences.length} differences</span>
          <span class="ch-stars">${"★".repeat(saved.stars)}${"☆".repeat(3 - saved.stars)}</span></div>
          <div class="ch-meta"><span>${locked ? "Finish the previous chapter" : saved.bestScore ? `Best ${saved.bestScore.toLocaleString("en-US")}` : "Not played yet"}</span></div>
        </button>`;
      }).join("")}
    </div>
    <div class="overlay-actions">
      <button class="big-btn" id="ov-continue" type="button">Continue: ${state.scene.name}</button>
      <button class="big-btn ghost" id="ov-how" type="button">How to play</button>
    </div>`;
  showOverlay();
  els.overlayContent.querySelectorAll("[data-thumb]").forEach((canvas) => {
    paintThumbnail(canvas, SCENES[Number(canvas.dataset.thumb)]);
  });
  els.overlayContent.querySelectorAll("[data-scene]").forEach((btn) => {
    btn.addEventListener("click", () => { sound.click(); startScene(Number(btn.dataset.scene)); });
  });
  $("ov-continue").addEventListener("click", () => { sound.click(); hideOverlay(); if (state.over) startScene(state.sceneIndex); });
  $("ov-how").addEventListener("click", () => { sound.click(); showHow(); });
}

function showHow() {
  els.overlayContent.innerHTML = `
    <p class="overlay-kicker">How to play</p>
    <h2 class="overlay-title">Spot every secret</h2>
    <div class="how-list">
      <p><b>1 · Compare the twins.</b> The left picture is the original; the right one hides
        8–10 small changes — a colour swapped, an object missing, a number altered, a detail added.</p>
      <p><b>2 · Click either picture</b> where they differ. A gold ring marks the find on both
        panels and the big counter shows how many remain. Wrong clicks cost points and seconds,
        and break your streak.</p>
      <p><b>3 · Chain finds</b> for streak bonuses, spend a <b>Hint</b> (H) when stuck — a lantern
        glows around one secret — and toggle the <b>Magnifier</b> (M) for a close look.</p>
      <p><b>4 · Keyboard:</b> arrow keys move the reticle, <b>Enter</b> marks, <b>Tab</b> swaps panel,
        <b>P</b> pauses, <b>R</b> restarts. Finish fast, clean and hint-free for three stars.</p>
      <p><b>Modes:</b> Cozy (6:00, 5 hints), Classic (4:00, 3 hints) and Blitz (2:15, 2 hints).
        Progress and best scores are saved on this device.</p>
    </div>
    <div class="overlay-actions">
      <button class="big-btn" id="ov-play" type="button">Start hunting</button>
      <button class="big-btn ghost" id="ov-map2" type="button">Chapter map</button>
    </div>`;
  showOverlay();
  $("ov-play").addEventListener("click", () => { sound.click(); hideOverlay(); if (!state.playing && !state.over) startScene(state.sceneIndex); });
  $("ov-map2").addEventListener("click", () => { sound.click(); showMap(); });
}

function showPause() {
  els.overlayContent.innerHTML = `
    <p class="overlay-kicker">Paused</p>
    <h2 class="overlay-title">The lanterns wait</h2>
    <p class="overlay-sub">${state.scene.name} · ${state.scene.differences.length - state.foundIds.size} differences remaining · ${formatClock(state.secondsLeft)} on the clock.</p>
    <div class="overlay-actions">
      <button class="big-btn" id="ov-resume" type="button">Resume</button>
      <button class="big-btn ghost" id="ov-restart" type="button">Restart chapter</button>
      <button class="big-btn ghost" id="ov-map3" type="button">Chapter map</button>
    </div>`;
  showOverlay();
  $("ov-resume").addEventListener("click", () => togglePause(false));
  $("ov-restart").addEventListener("click", () => { sound.click(); startScene(state.sceneIndex); });
  $("ov-map3").addEventListener("click", () => { sound.click(); state.paused = false; showMap(); });
}

function showOverlay() { els.overlay.hidden = false; }
function hideOverlay() { els.overlay.hidden = true; }

function togglePause(force) {
  if (!state.playing || state.over) return;
  state.paused = force !== undefined ? force : !state.paused;
  if (state.paused) showPause();
  else hideOverlay();
  $("btn-pause").textContent = state.paused ? "Resume" : "Pause";
}

// ---------- drawing markers over the painted twins ----------
function drawMarker(ctx, d, index, now, style) {
  const pulse = settings.reducedMotion ? 0 : Math.sin(now / 260 + index) * 1.6;
  const r = Math.max(24, d.r * 0.92) + pulse;
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = style === "missed" ? "#ff6b8a" : "#ffd166";
  ctx.shadowColor = style === "missed" ? "rgba(255,107,138,0.9)" : "rgba(255,209,102,0.95)";
  ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "rgba(255,246,220,0.95)";
  ctx.beginPath(); ctx.arc(d.x, d.y, r - 5, 0, Math.PI * 2); ctx.stroke();
  // numbered badge
  const bx = d.x + r * 0.72, by = d.y - r * 0.72;
  ctx.fillStyle = style === "missed" ? "#ff6b8a" : "#3ddc97";
  ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2.6; ctx.strokeStyle = "#fff6dc"; ctx.stroke();
  ctx.fillStyle = "#123524";
  ctx.font = "900 13px 'Trebuchet MS', system-ui, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(style === "missed" ? "?" : "✓", bx, by + 0.5);
  ctx.restore();
}

function drawPanel(panel, panelIndex, now, dt) {
  const ctx = panel.ctx;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(panel.base, 0, 0);
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);

  state.scene.differences.forEach((d, i) => {
    if (state.foundIds.has(d.id)) drawMarker(ctx, d, i, now, "found");
    else if (state.over && !state.won) drawMarker(ctx, d, i, now, "missed");
  });

  if (state.hintTarget && now < state.hintUntil && !state.foundIds.has(state.hintTarget.id)) {
    const d = state.hintTarget;
    const t = Math.max(0, Math.min(1, 1 - (state.hintUntil - now) / 2600));
    const r = 66 - t * 30 + Math.sin(now / 130) * 4;
    ctx.save();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255,209,102,0.95)";
    ctx.shadowColor = "rgba(255,209,102,0.9)";
    ctx.shadowBlur = 18;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 40;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (state.mistakeMark && state.mistakeMark.panel === panelIndex && now < state.mistakeMark.until) {
    const { x, y } = state.mistakeMark;
    ctx.save();
    ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.shadowColor = "rgba(255,80,80,0.8)"; ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(x - 15, y - 15); ctx.lineTo(x + 15, y + 15);
    ctx.moveTo(x + 15, y - 15); ctx.lineTo(x - 15, y + 15);
    ctx.stroke();
    ctx.restore();
  }

  if (state.reticle.visible && state.reticle.panel === panelIndex && state.playing && !state.paused) {
    const { x, y } = state.reticle;
    ctx.save();
    ctx.strokeStyle = "#fff3d6"; ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 6;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#ffd166";
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffd166";
    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // particles + floaters (shared world, drawn on both twins)
  for (const p of state.particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.colour;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (const f of state.floaters) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - f.age / 1.15);
    ctx.font = "900 25px 'Trebuchet MS', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 5; ctx.strokeStyle = "rgba(30,16,50,0.85)";
    const y = f.y - f.age * 42;
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, y);
    ctx.restore();
  }
  void dt;
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.over && !demoMode) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) sound.tick();
      refreshHud();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      refreshHud();
      endScene(false);
    }
  }
  for (const p of state.particles) {
    p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vx *= 0.985;
  }
  state.particles = state.particles.filter((p) => p.age < p.life);
  for (const f of state.floaters) f.age += dt;
  state.floaters = state.floaters.filter((f) => f.age < 1.15);
  els.hintBtn.disabled = state.hintsLeft <= 0
    || (performance.now() - state.lastHintMs < 12000 && !demoMode);
  panels.forEach((panel, i) => drawPanel(panel, i, now, dt));
  requestAnimationFrame(frame);
}

// ---------- input ----------
function pictureCoords(panel, event) {
  const rect = panel.canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PICTURE_W,
    y: ((event.clientY - rect.top) / rect.height) * PICTURE_H,
    px: event.clientX - rect.left,
    py: event.clientY - rect.top,
    rect,
  };
}

panels.forEach((panel, panelIndex) => {
  panel.canvas.addEventListener("click", (event) => {
    const { x, y } = pictureCoords(panel, event);
    state.reticle = { panel: panelIndex, x, y, visible: state.reticle.visible };
    markAt(panelIndex, x, y);
  });
  panel.canvas.addEventListener("mousemove", (event) => {
    if (!state.lensOn) { panel.lens.hidden = true; return; }
    const { x, y, px, py } = pictureCoords(panel, event);
    const lens = panel.lens;
    lens.hidden = false;
    lens.style.left = `${px}px`;
    lens.style.top = `${py}px`;
    const lctx = lens.getContext("2d");
    const view = 92; // logical units shown in the lens
    lctx.imageSmoothingEnabled = true;
    lctx.clearRect(0, 0, lens.width, lens.height);
    lctx.drawImage(panel.base,
      (x - view / 2) * SCALE, (y - view / 2) * SCALE, view * SCALE, view * SCALE,
      0, 0, lens.width, lens.height);
    lctx.strokeStyle = "rgba(255,209,102,0.85)";
    lctx.lineWidth = 2;
    lctx.beginPath();
    lctx.moveTo(lens.width / 2 - 14, lens.height / 2);
    lctx.lineTo(lens.width / 2 + 14, lens.height / 2);
    lctx.moveTo(lens.width / 2, lens.height / 2 - 14);
    lctx.lineTo(lens.width / 2, lens.height / 2 + 14);
    lctx.stroke();
  });
  panel.canvas.addEventListener("mouseleave", () => { panel.lens.hidden = true; });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (!els.overlay.hidden && key !== "escape" && key !== "p") return;
  const step = event.shiftKey ? 26 : 11;
  const r = state.reticle;
  if (key.startsWith("arrow")) {
    r.visible = true;
    if (key === "arrowleft") r.x -= step;
    if (key === "arrowright") r.x += step;
    if (key === "arrowup") r.y -= step;
    if (key === "arrowdown") r.y += step;
    r.x = Math.max(8, Math.min(PICTURE_W - 8, r.x));
    r.y = Math.max(8, Math.min(PICTURE_H - 8, r.y));
  } else if (key === "tab") {
    event.preventDefault();
    r.panel = 1 - r.panel;
    r.visible = true;
  } else if (key === "enter" || key === " ") {
    if (r.visible) markAt(r.panel, r.x, r.y);
  } else if (key === "h") useHint();
  else if (key === "m") toggleLens();
  else if (key === "p" || key === "escape") togglePause();
  else if (key === "r") { sound.click(); startScene(state.sceneIndex); }
});

function toggleLens() {
  state.lensOn = !state.lensOn;
  els.lensBtn.setAttribute("aria-pressed", String(state.lensOn));
  els.lensBtn.textContent = state.lensOn ? "Magnifier on" : "Magnifier";
  if (!state.lensOn) panels.forEach((p) => { p.lens.hidden = true; });
  toast(state.lensOn ? "Magnifier on — hover either picture to zoom in." : "Magnifier off.");
}

els.hintBtn.addEventListener("click", useHint);
els.lensBtn.addEventListener("click", () => { sound.click(); toggleLens(); });
$("btn-pause").addEventListener("click", () => togglePause());
$("btn-restart").addEventListener("click", () => { sound.click(); startScene(state.sceneIndex); });
$("btn-map").addEventListener("click", () => { sound.click(); showMap(); });
$("btn-how").addEventListener("click", () => { sound.click(); showHow(); });

function applySettings() {
  sound.setMuted(settings.muted);
  document.body.classList.toggle("reduced-motion", settings.reducedMotion);
  $("btn-sound").textContent = settings.muted ? "Sound off" : "Sound on";
  $("btn-sound").setAttribute("aria-pressed", String(settings.muted));
  $("btn-motion").textContent = settings.reducedMotion ? "Motion reduced" : "Motion on";
  $("btn-motion").setAttribute("aria-pressed", String(settings.reducedMotion));
}
$("btn-sound").addEventListener("click", () => {
  settings.muted = !settings.muted;
  store.write("twinlight-settings", settings);
  applySettings();
  if (!settings.muted) sound.click();
});
$("btn-motion").addEventListener("click", () => {
  settings.reducedMotion = !settings.reducedMotion;
  store.write("twinlight-settings", settings);
  applySettings();
});
els.difficulty.addEventListener("change", () => {
  state.difficulty = DIFFICULTIES.find((d) => d.id === els.difficulty.value) || DIFFICULTIES[1];
  sound.click();
  startScene(state.sceneIndex);
});

// ---------- boot (with a deterministic demo state for screenshots) ----------
applySettings();
const startIndex = Math.max(0, Math.min(SCENES.length - 1, Number(params.get("scene") || 0)));
startScene(startIndex);
if (demoMode) {
  const foundIdx = (params.get("found") || "0,2,4").split(",").map(Number).filter((n) => Number.isFinite(n));
  for (const i of foundIdx) {
    const d = state.scene.differences[i];
    if (d) { state.foundIds.add(d.id); state.foundOrder.push(d.id); }
  }
  state.score = Number(params.get("score") || 1450);
  state.streak = Number(params.get("streak") || 3);
  state.bestStreak = state.streak;
  state.mistakes = Number(params.get("mistakes") || 1);
  state.hintsLeft = Number(params.get("hints") || 2);
  state.secondsLeft = Number(params.get("time") || 167);
  const last = state.scene.differences[foundIdx[foundIdx.length - 1]];
  if (last) {
    toast(`Found: ${last.label}. ${state.scene.differences.length - state.foundIds.size} to go.`, "good");
    state.floaters.push({ x: last.x, y: last.y - 34, text: "+280", age: 0.25, colour: "#a8f4cf" });
    burst(last.x, last.y, ["#ffd166", "#3ddc97", "#ff8fab"], 18);
  }
  if (params.has("hint")) {
    const remaining = state.scene.differences.filter((d) => !state.foundIds.has(d.id));
    state.hintTarget = remaining[0] || null;
    state.hintUntil = performance.now() + 60000;
  }
  if (params.has("reticle")) state.reticle.visible = true;
  refreshHud();
  if (params.has("map")) showMap();
  else if (params.has("how")) showHow();
}
requestAnimationFrame(frame);
