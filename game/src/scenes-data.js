// Twinlight Tales — scene catalogue and the exact difference data.
// Every difference is data first: a centre in the 560x420 picture space,
// a fair click radius, the kind of change, and a label revealed on a find.
// The painters in paint-*.js draw the altered twin from these same ids,
// so what you see and what you can click can never drift apart.

export const PICTURE_W = 560;
export const PICTURE_H = 420;

export const DIFFICULTIES = [
  { id: "cozy", name: "Cozy", seconds: 360, hints: 5, mistakeSeconds: 3, blurb: "6:00 · 5 hints · gentle" },
  { id: "classic", name: "Classic", seconds: 240, hints: 3, mistakeSeconds: 5, blurb: "4:00 · 3 hints · the intended hunt" },
  { id: "blitz", name: "Blitz", seconds: 135, hints: 2, mistakeSeconds: 8, blurb: "2:15 · 2 hints · sweaty palms" },
];

function diff(id, x, y, r, kind, label) {
  return { id, x, y, r, kind, label };
}

export const SCENES = [
  {
    id: "lantern-harbor",
    name: "Lantern Harbor at Dusk",
    place: "Chapter 1 · The Coast",
    story: "The ferry leaves at first star. Someone has been rearranging the harbor again…",
    palette: ["#2b3a67", "#ff9e6d", "#ffd9a0"],
    differences: [
      diff("h-lighthouse-stripe", 472, 128, 36, "colour", "The lighthouse bands changed colour"),
      diff("h-gull", 148, 66, 30, "missing", "A gull has flown off"),
      diff("h-sail-star", 284, 228, 32, "pattern", "The sail emblem is different"),
      diff("h-lantern", 96, 158, 28, "missing", "A harbor lantern went out"),
      diff("h-window", 66, 222, 28, "colour", "A cottage window went dark"),
      diff("h-sign-number", 382, 336, 27, "number", "The dock sign shows another number"),
      diff("h-cat", 452, 362, 34, "colour", "The dock cat changed its scarf"),
      diff("h-buoy", 522, 332, 30, "added", "An extra buoy appeared in the water"),
    ],
  },
  {
    id: "bakery-lane",
    name: "Mosswood Bakery Lane",
    place: "Chapter 2 · The Village",
    story: "Warm bread, bunting, and a cat who insists she owns the whole lane.",
    palette: ["#7ec8b8", "#f6d8a8", "#c95d4e"],
    differences: [
      diff("b-clock", 470, 84, 34, "moved", "The tower clock tells another time"),
      diff("b-awning", 150, 188, 30, "colour", "The bakery awning stripes changed"),
      diff("b-sign", 150, 124, 28, "letter", "The bakery sign lost a letter"),
      diff("b-bread", 118, 262, 36, "missing", "A loaf vanished from the window"),
      diff("b-flowers", 316, 238, 34, "colour", "The window-box flowers changed colour"),
      diff("b-bicycle", 424, 330, 38, "added", "Flowers appeared in the bicycle basket"),
      diff("b-pigeon", 84, 362, 30, "missing", "One pigeon wandered away"),
      diff("b-curtain", 452, 216, 32, "pattern", "The upstairs curtain pattern changed"),
    ],
  },
  {
    id: "conservatory",
    name: "The Clockwork Conservatory",
    place: "Chapter 3 · The Glasshouse",
    story: "Brass gears turn the sprinklers while butterflies audit every bloom.",
    palette: ["#1f5c4d", "#a8e063", "#ffe9a8"],
    differences: [
      diff("c-butterfly", 128, 96, 32, "colour", "A butterfly changed its wings"),
      diff("c-lantern", 448, 92, 32, "colour", "A hanging lantern changed colour"),
      diff("c-fountain", 280, 268, 40, "pattern", "The fountain medallion changed"),
      diff("c-frog", 392, 352, 32, "missing", "The fountain frog hopped away"),
      diff("c-pot", 92, 344, 36, "pattern", "A plant pot lost its spots"),
      diff("c-orchid", 486, 252, 34, "missing", "An orchid bloom is missing"),
      diff("c-can", 176, 368, 34, "colour", "The watering can changed colour"),
      diff("c-gear", 280, 92, 36, "moved", "The great gear turned"),
      diff("c-mushroom", 500, 368, 30, "added", "A toadstool sprouted overnight"),
    ],
  },
  {
    id: "night-market",
    name: "Starlight Night Market",
    place: "Chapter 4 · The Fair",
    story: "Lanterns, dumplings, and a ferris wheel that only turns after dark.",
    palette: ["#241b4d", "#ff6b9d", "#ffd166"],
    differences: [
      diff("m-moon", 72, 64, 36, "pattern", "The moon changed its phase"),
      diff("m-ferris-cabin", 419, 72, 34, "colour", "A ferris-wheel cabin changed colour"),
      diff("m-balloon", 150, 140, 34, "colour", "A balloon changed colour"),
      diff("m-sign-price", 150, 258, 36, "number", "The dumpling price changed"),
      diff("m-lantern", 330, 132, 30, "missing", "A string lantern went missing"),
      diff("m-awning", 404, 244, 42, "pattern", "The sweet stall awning changed pattern"),
      diff("m-cat-hat", 262, 362, 34, "added", "The market cat gained a party hat"),
      diff("m-star", 238, 58, 28, "added", "A new star appeared"),
      diff("m-crate", 500, 356, 34, "missing", "A crate of oranges vanished"),
    ],
  },
  {
    id: "puddleduck-farm",
    name: "Puddleduck Farm Morning",
    place: "Chapter 5 · The Fields",
    story: "Sunflowers taller than the scarecrow, and chores that keep reshuffling.",
    palette: ["#8ed0ff", "#ffd93d", "#6ab04c"],
    differences: [
      diff("f-windmill", 486, 96, 40, "moved", "The windmill blades turned"),
      diff("f-barn-door", 128, 238, 42, "pattern", "The barn door brace changed"),
      diff("f-sunflower", 300, 190, 32, "missing", "A sunflower lost its face"),
      diff("f-cow-spot", 414, 300, 38, "missing", "The cow lost a spot"),
      diff("f-tractor-wheel", 218, 338, 38, "size", "The tractor wheel shrank"),
      diff("f-chicken", 92, 368, 30, "missing", "A hen is missing from the yard"),
      diff("f-scarecrow-hat", 330, 252, 30, "colour", "The scarecrow changed hats"),
      diff("f-cloud", 150, 62, 40, "pattern", "A cloud changed shape"),
      diff("f-apples", 500, 330, 34, "colour", "The apple barrel changed fruit"),
      diff("f-fence", 262, 268, 32, "missing", "A fence rail is missing"),
    ],
  },
  {
    id: "aurora-observatory",
    name: "Aurora Observatory",
    place: "Chapter 6 · The Snowline",
    story: "The last chapter: green fire in the sky and cocoa going cold indoors.",
    palette: ["#0d2137", "#3ddc97", "#cfe8ff"],
    differences: [
      diff("a-telescope", 360, 142, 46, "moved", "The telescope tilted"),
      diff("a-owl", 96, 150, 34, "missing", "The owl left its branch"),
      diff("a-window", 150, 292, 34, "colour", "The cabin window went dark"),
      diff("a-fox-scarf", 452, 356, 36, "colour", "The fox changed its scarf"),
      diff("a-lantern", 262, 298, 32, "missing", "The path lantern went out"),
      diff("a-constellation", 238, 72, 40, "added", "A star joined the constellation"),
      diff("a-sled", 96, 372, 38, "colour", "The sled changed colour"),
      diff("a-ornament", 500, 252, 32, "added", "An ornament appeared on the pine"),
      diff("a-sign", 330, 250, 34, "letter", "The observatory sign changed"),
      diff("a-aurora", 150, 52, 44, "colour", "An aurora ribbon changed colour"),
    ],
  },
];

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0];
}

export function totalDifferences() {
  return SCENES.reduce((n, s) => n + s.differences.length, 0);
}
