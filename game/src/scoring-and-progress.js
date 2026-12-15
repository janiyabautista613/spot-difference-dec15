// Pure scoring, streak, hint and star rules for Twinlight Tales.
// Kept free of DOM and canvas so node tests can exercise every rule.

export const SCORE = {
  findBase: 200,
  streakStep: 40,
  streakCap: 8,
  mistakePenalty: 60,
  hintPenalty: 120,
  secondBonus: 4,
  flawlessBonus: 500,
};

export function findPoints(streakBefore, secondsLeft) {
  const streak = Math.min(streakBefore, SCORE.streakCap);
  const hurry = secondsLeft > 0 && secondsLeft < 30 ? 50 : 0;
  return SCORE.findBase + streak * SCORE.streakStep + hurry;
}

export function applyFind(state, secondsLeft) {
  const points = findPoints(state.streak, secondsLeft);
  return {
    ...state,
    score: state.score + points,
    streak: state.streak + 1,
    bestStreak: Math.max(state.bestStreak, state.streak + 1),
    lastPoints: points,
  };
}

export function applyMistake(state) {
  return {
    ...state,
    score: Math.max(0, state.score - SCORE.mistakePenalty),
    streak: 0,
    mistakes: state.mistakes + 1,
    lastPoints: -SCORE.mistakePenalty,
  };
}

export function applyHint(state) {
  return {
    ...state,
    score: Math.max(0, state.score - SCORE.hintPenalty),
    hintsLeft: Math.max(0, state.hintsLeft - 1),
    hintsUsed: state.hintsUsed + 1,
    lastPoints: -SCORE.hintPenalty,
  };
}

export function finishBonus(secondsLeft, mistakes, hintsUsed) {
  let bonus = Math.max(0, Math.floor(secondsLeft)) * SCORE.secondBonus;
  if (mistakes === 0) bonus += SCORE.flawlessBonus;
  if (hintsUsed === 0) bonus += 250;
  return bonus;
}

export function starsFor(found, total, mistakes, hintsUsed, secondsLeft, won) {
  if (!won) return 0;
  let stars = 1;
  if (mistakes <= 3 && hintsUsed <= 1) stars = 2;
  if (mistakes === 0 && hintsUsed === 0 && secondsLeft >= 30) stars = 3;
  if (found < total) stars = Math.min(stars, 1);
  return stars;
}

export function hintReady(nowMs, lastHintMs, hintsLeft) {
  return hintsLeft > 0 && nowMs - lastHintMs >= 12000;
}

export function nearestDifference(differences, foundIds, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of differences) {
    if (foundIds.has(d.id)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

export function alreadyFoundAt(differences, foundIds, x, y) {
  return differences.some((d) => foundIds.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function mergeProgress(saved, sceneId, result) {
  const next = { ...(saved || {}) };
  const prev = next[sceneId] || { stars: 0, bestScore: 0, bestSecondsLeft: 0, wins: 0 };
  next[sceneId] = {
    stars: Math.max(prev.stars, result.stars),
    bestScore: Math.max(prev.bestScore, result.score),
    bestSecondsLeft: Math.max(prev.bestSecondsLeft, result.secondsLeft || 0),
    wins: prev.wins + (result.won ? 1 : 0),
  };
  return next;
}

export function unlockedSceneCount(progress, sceneIds) {
  let count = 1;
  for (const id of sceneIds) {
    if (progress && progress[id] && progress[id].wins > 0) count += 1;
    else break;
  }
  return Math.min(count, sceneIds.length);
}
