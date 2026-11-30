// Nur, as EESI draws her (eesi.ai memo/js/pet/drawing.js, built from packages/ui petDrawing.ts).
// Ramadan Giving adds accessories: crescent (a gold hairpin), lantern (a fanous she carries), rg (both), and rgscarf.
// The memo's companion and the platform's Nur draw the same pet from that file.

// packages/ui/src/speech/components/live/pet/petLooks.ts
var PET_FURS = {
  cloud: { body: ["#FFFFFE", "#F9F6F0", "#EAE3D8", "#D9D1C4"], billow: ["#FFFFFF", "#FFFDF9", "#E9E2D7"], under: "#C9BFB1" },
  peach: { body: ["#FFF8F2", "#FFE6D5", "#F9C9AA", "#EEAA85"], billow: ["#FFFFFF", "#FFF1E7", "#F5C8AC"], under: "#DD9168" },
  rose: { body: ["#FFF6F8", "#FFE1E8", "#F7BFCD", "#EA9DB2"], billow: ["#FFFFFF", "#FFEFF3", "#F2C2CF"], under: "#D9849C" },
  lilac: { body: ["#FBF8FF", "#ECE3FD", "#D6C6F5", "#BCA6E6"], billow: ["#FFFFFF", "#F4EEFF", "#D8CAF3"], under: "#A48BD2" },
  sky: { body: ["#F6FBFF", "#DFF0FE", "#BDDDF8", "#98C3EC"], billow: ["#FFFFFF", "#EDF6FF", "#BFDCF5"], under: "#7DAAD8" },
  mint: { body: ["#F5FDF9", "#DCF5E8", "#B6E6CD", "#8FD0AF"], billow: ["#FFFFFF", "#EAFAF1", "#B9E5CE"], under: "#72B895" },
  sun: { body: ["#FFFDF0", "#FFF3C4", "#FCE08A", "#F2C75E"], billow: ["#FFFFFF", "#FFF8DC", "#F8DF91"], under: "#DAAA3F" },
  sand: { body: ["#FCF8F1", "#F2E7D3", "#E0CBA8", "#CBB087"], billow: ["#FFFFFF", "#F8F1E4", "#E1CDAA"], under: "#B3966D" },
  cocoa: { body: ["#F2E4D9", "#DCBFA9", "#BE9377", "#A07457"], billow: ["#FBF1E9", "#E8D2C2", "#C59D82"], under: "#86593E" }
};
var NUR_MODE_FURS = {
  listening: { body: ["#FFEADF", "#F7B99C", "#E48C68", "#C8663F"], billow: ["#FFF6F1", "#FBCDB7", "#E99878"], under: "#A9522F" }
};
var PET_EYES_COLOURS = {
  amber: ["#6B3A22", "#2A140B", "#120804"],
  ocean: ["#3A7DB8", "#1B4670", "#0A1E33"],
  forest: ["#4A8A55", "#22482A", "#0C1C10"],
  violet: ["#7D58BD", "#3E2766", "#190F2B"],
  rose: ["#C0577A", "#62253B", "#260D17"],
  gold: ["#C9952E", "#694A12", "#281C06"],
  silver: ["#9AA4B1", "#525B66", "#1F242B"]
};
var PET_ACCESSORIES = {
  none: "",
  glasses: `<g fill="none" stroke="#D9B26A" stroke-width="2.6" stroke-linecap="round"><circle cx="44" cy="59" r="15" fill="#FFFFFF" fill-opacity="0.07"/><circle cx="76" cy="59" r="15" fill="#FFFFFF" fill-opacity="0.07"/><path d="M59 56.5Q60 54 61 56.5M29.2 56.5 19.5 53.5M90.8 56.5 100.5 53.5"/></g>`,
  headphones: `<path d="M14 66C10 14 110 14 106 66" fill="none" stroke="#1D1D1F" stroke-width="5.2" stroke-linecap="round"/><rect x="4" y="55" width="15" height="25" rx="6.5" fill="#2B2B2E"/><rect x="101" y="55" width="15" height="25" rx="6.5" fill="#2B2B2E"/><rect x="8" y="59" width="7" height="17" rx="3.5" fill="#E2574C"/><rect x="105" y="59" width="7" height="17" rx="3.5" fill="#E2574C"/>`,
  beret: `<ellipse cx="68" cy="12.5" rx="31" ry="10.5" transform="rotate(-11 68 12.5)" fill="#C2414B"/><ellipse cx="62" cy="9" rx="17" ry="4.2" transform="rotate(-11 62 9)" fill="#FFFFFF" fill-opacity="0.16"/><path d="M71 2.6q2.4-5 7-3.6" fill="none" stroke="#8E2A33" stroke-width="2.6" stroke-linecap="round"/>`,
  bow: `<path d="M93 28C83 16 74 22 78.5 31.5 82 37.5 89 33 93 28Z" fill="#F06C9B"/><path d="M93 28C103 16 112 22 107.5 31.5 104 37.5 97 33 93 28Z" fill="#F06C9B"/><path d="M84 25.5c2.5 1.4 4.8 1.8 7 1.2M102 25.5c-2.5 1.4-4.8 1.8-7 1.2" fill="none" stroke="#C93F73" stroke-width="1.3" stroke-linecap="round"/><circle cx="93" cy="28" r="4.4" fill="#D94F82"/>`,
  crown: `<path d="M41 19V6.5l7.5 6.2L54.5 1 60 9.6 65.5 1l6 11.7L79 6.5V19Z" fill="#F4C443" stroke="#C98F1A" stroke-width="1.2" stroke-linejoin="round"/><rect x="41" y="15.4" width="38" height="3.6" fill="#E0A526"/><circle cx="60" cy="13.2" r="2.3" fill="#E2574C"/><circle cx="49.5" cy="14" r="1.6" fill="#4A90E2"/><circle cx="70.5" cy="14" r="1.6" fill="#4A90E2"/>`,
  gradcap: `<path d="M42 12v9.5q18 8 36 0V12Z" fill="#2E323A"/><path d="M60-2.5 93 8 60 18.5 27 8Z" fill="#22252B"/><circle cx="60" cy="8" r="2" fill="#E8B83A"/><path d="M60 8Q83 9.5 88 12v12" fill="none" stroke="#E8B83A" stroke-width="1.8" stroke-linecap="round"/><rect x="85.6" y="22.5" width="4.8" height="8" rx="1.6" fill="#E8B83A"/>`,
  flower: `<g fill="#FF8FB1"><circle cx="31" cy="23.5" r="5.6"/><circle cx="37.2" cy="28" r="5.6"/><circle cx="34.8" cy="35.3" r="5.6"/><circle cx="27.2" cy="35.3" r="5.6"/><circle cx="24.8" cy="28" r="5.6"/></g><circle cx="31" cy="30" r="3.8" fill="#FFD25E"/>`,
  beanie: `<path d="M23 31C21 3 99 3 97 31Z" fill="#4F7DD6"/><path d="M36 9.5v20M48 6.2v23.5M60 5.2v24.5M72 6.2v23.5M84 9.5v20" stroke="#000000" stroke-opacity="0.12" stroke-width="1.6" stroke-linecap="round"/><rect x="20" y="24.5" width="80" height="11" rx="5.5" fill="#3D67BC"/><circle cx="60" cy="1.5" r="7.2" fill="#F4F1EA"/>`,
  sprout: `<path d="M60 13C60 7 58.8 3.6 60 -1" fill="none" stroke="#4E9B53" stroke-width="2.4" stroke-linecap="round"/><path d="M60 2.2C52 -4.2 44.6 0.6 46.8 6.4 52 7.6 57 5.6 60 2.2Z" fill="#69B86E"/><path d="M60 0.2C68 -7 76.4 -3.2 74.2 3 69 5.2 63.4 3.6 60 0.2Z" fill="#7CCB7F"/>`,
  crescent: `<path d="M94.23 17.11A8.5 8.5 0 1 1 84.36 6.66A7.2 7.2 0 0 0 94.23 17.11Z" fill="#F2CB5E" stroke="#BF8F22" stroke-width="1.1" stroke-linejoin="round"/><path d="M80.4 13.6Q80.9 9.4 84.2 7.6" fill="none" stroke="#FFF6D8" stroke-opacity="0.85" stroke-width="1.3" stroke-linecap="round"/><path d="M100.5 -1l1.15 2.55 2.55 1.15-2.55 1.15-1.15 2.55-1.15-2.55-2.55-1.15 2.55-1.15z" fill="#F6D77A"/>`,
  rgscarf: `<path d="M13 85.5C34 98 86 98 107 85.5v10C86 108 34 108 13 95.5Z" fill="#0F5C6B"/><path d="M79 99h9.5l4.2 17.5H82.4Z" fill="#0A4B59"/><path d="M80.6 105.5h9.4M81.8 111h9.6" stroke="#E5C676" stroke-opacity="0.95" stroke-width="1.6"/><path d="M24 92.5C44 101.5 76 101.5 96 92.5" fill="none" stroke="#E5C676" stroke-opacity="0.6" stroke-width="1.6"/><path d="M20 89.6C42 99 78 99 100 89.6" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1.2"/>`,
  lantern: `<circle cx="112" cy="97.6" r="10.5" fill="#FFE7A3" fill-opacity="0.07"/><circle cx="112" cy="97.6" r="8.2" fill="#FFE7A3" fill-opacity="0.09"/><circle cx="112" cy="97.6" r="6.2" fill="#FFF0C4" fill-opacity="0.12"/><path d="M108.6 83.2q3.4-5.6 6.8 0" fill="none" stroke="#B9861E" stroke-width="1.5" stroke-linecap="round"/><path d="M106.4 89Q112 81.6 117.6 89Z" fill="#E2B44A" stroke="#A8781C" stroke-width="1" stroke-linejoin="round"/><rect x="105.4" y="88.4" width="13.2" height="2.4" rx="1.1" fill="#C9971F"/><path d="M106.6 90.8H117.4L119 98.6 117.4 104.4H106.6L105 98.6Z" fill="#FFD66E" stroke="#B9861E" stroke-width="1.15" stroke-linejoin="round"/><path d="M107.6 91.8H116.4L117.8 98.6 116.4 103.4H107.6L106.2 98.6Z" fill="#FFF1C2" fill-opacity="0.75"/><ellipse cx="112" cy="98.4" rx="1.9" ry="3.1" fill="#FFFFFF" fill-opacity="0.95"/><path d="M110 90.8V104.4M114 90.8V104.4M105.2 98.6H118.8" stroke="#B9861E" stroke-width="0.85" stroke-opacity="0.9"/><rect x="105.8" y="104.2" width="12.4" height="2.4" rx="1.1" fill="#C9971F"/><path d="M110.6 106.6h2.8l-1.4 2.6Z" fill="#A8781C"/>`,
  rg: `<circle cx="112" cy="97.6" r="10.5" fill="#FFE7A3" fill-opacity="0.07"/><circle cx="112" cy="97.6" r="8.2" fill="#FFE7A3" fill-opacity="0.09"/><circle cx="112" cy="97.6" r="6.2" fill="#FFF0C4" fill-opacity="0.12"/><path d="M108.6 83.2q3.4-5.6 6.8 0" fill="none" stroke="#B9861E" stroke-width="1.5" stroke-linecap="round"/><path d="M106.4 89Q112 81.6 117.6 89Z" fill="#E2B44A" stroke="#A8781C" stroke-width="1" stroke-linejoin="round"/><rect x="105.4" y="88.4" width="13.2" height="2.4" rx="1.1" fill="#C9971F"/><path d="M106.6 90.8H117.4L119 98.6 117.4 104.4H106.6L105 98.6Z" fill="#FFD66E" stroke="#B9861E" stroke-width="1.15" stroke-linejoin="round"/><path d="M107.6 91.8H116.4L117.8 98.6 116.4 103.4H107.6L106.2 98.6Z" fill="#FFF1C2" fill-opacity="0.75"/><ellipse cx="112" cy="98.4" rx="1.9" ry="3.1" fill="#FFFFFF" fill-opacity="0.95"/><path d="M110 90.8V104.4M114 90.8V104.4M105.2 98.6H118.8" stroke="#B9861E" stroke-width="0.85" stroke-opacity="0.9"/><rect x="105.8" y="104.2" width="12.4" height="2.4" rx="1.1" fill="#C9971F"/><path d="M110.6 106.6h2.8l-1.4 2.6Z" fill="#A8781C"/><path d="M94.23 17.11A8.5 8.5 0 1 1 84.36 6.66A7.2 7.2 0 0 0 94.23 17.11Z" fill="#F2CB5E" stroke="#BF8F22" stroke-width="1.1" stroke-linejoin="round"/><path d="M80.4 13.6Q80.9 9.4 84.2 7.6" fill="none" stroke="#FFF6D8" stroke-opacity="0.85" stroke-width="1.3" stroke-linecap="round"/><path d="M100.5 -1l1.15 2.55 2.55 1.15-2.55 1.15-1.15 2.55-1.15-2.55-2.55-1.15 2.55-1.15z" fill="#F6D77A"/>`,
  scarf: `<path d="M13 85.5C34 98 86 98 107 85.5v10C86 108 34 108 13 95.5Z" fill="#E2574C"/><path d="M79 99h9.5l4.2 17.5H82.4Z" fill="#D24A40"/><path d="M80.6 105.5h9.4M81.8 111h9.6" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.6"/><path d="M24 92.5C44 101.5 76 101.5 96 92.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.6"/>`
};
var has = (table, key) => typeof key === "string" && Object.prototype.hasOwnProperty.call(table, key);
function resolvePetLook(look) {
  const [furKey, eyesKey, wearKey] = [look?.fur, look?.eyes, look?.accessory];
  const fur = has(PET_FURS, furKey) || has(NUR_MODE_FURS, furKey) ? furKey : "cloud";
  const eyes = has(PET_EYES_COLOURS, eyesKey) ? eyesKey : "amber";
  const accessory = has(PET_ACCESSORIES, wearKey) ? wearKey : "none";
  return {
    fur,
    eyes,
    accessory,
    palette: has(PET_FURS, fur) ? PET_FURS[fur] : NUR_MODE_FURS[fur],
    iris: PET_EYES_COLOURS[eyes],
    wear: PET_ACCESSORIES[accessory]
  };
}

// packages/ui/src/speech/components/live/pet/petDrawing.ts
var PET_VIEWBOX = "-8 -8 136 128";
var PET_EYE_CENTER = { x: 0.5, y: 0.525 };
var PET_EYES = [
  { cx: 44, cy: 59, lean: 0.7 },
  { cx: 76, cy: 59, lean: -0.7 }
];
var EYE_RX = 12.8;
var EYE_RY = 14.4;
var IRIS_R = 7.9;
var LOBES = [
  [60, 68, 53, 34],
  [27, 50, 15.5],
  [46, 35, 20],
  [72, 31, 22],
  [95, 46, 15.5],
  [12, 72, 12],
  [108, 72, 12],
  [33, 95, 13],
  [60, 99, 15, 12],
  [87, 95, 13]
];
var PUFFS = [
  [21, 87, 7.5],
  [99, 87, 7.5],
  [46, 104, 7],
  [74, 104, 7]
];
function wobble(angle, seed) {
  return 0.55 * Math.sin(3 * angle + seed) + 0.3 * Math.sin(7 * angle + seed * 1.7) + 0.15 * Math.sin(13 * angle + seed * 0.6);
}
var pair = (x, y) => `${x.toFixed(2)} ${y.toFixed(2)}`;
function fluffContour(cx, cy, rx, ry = rx, fluff = 1.6) {
  const scallops = Math.max(7, Math.round(Math.PI * (rx + ry) / 6.4));
  const count = scallops * 6;
  const seed = cx * 0.37 + cy * 0.71;
  const points = [];
  for (let i = 0; i < count; i++) {
    const angle = i / count * Math.PI * 2;
    const u = (angle + 0.04 * Math.sin(5 * angle + seed)) * scallops / (Math.PI * 2);
    const crest = Math.pow(Math.sin(Math.PI * (u - Math.floor(u))), 0.62);
    const lift = fluff * (crest - 0.62 + 0.28 * wobble(angle, seed));
    points.push([cx + (rx + lift) * Math.cos(angle), cy + (ry + lift) * Math.sin(angle)]);
  }
  const first = points[0];
  const last = points[count - 1];
  let path = `M${pair((last[0] + first[0]) / 2, (last[1] + first[1]) / 2)}`;
  points.forEach(([x, y], i) => {
    const next = points[(i + 1) % count];
    path += `Q${pair(x, y)} ${pair((x + next[0]) / 2, (y + next[1]) / 2)}`;
  });
  return `${path}Z`;
}
function spiral(cx, cy, r) {
  let d = "";
  const turns = 2.6;
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const a = i / steps * turns * Math.PI * 2;
    const rr = i / steps * r;
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`;
  }
  return d;
}
var LOBE_PATHS = LOBES.map(([cx, cy, rx, ry]) => fluffContour(cx, cy, rx, ry, rx > 30 ? 2.1 : 1.7));
var PUFF_PATHS = PUFFS.map(([cx, cy, r]) => fluffContour(cx, cy, r, r, 1.2));
var BILLOW_PATHS = LOBES.slice(1).map(([cx, cy, rx, ry]) => fluffContour(cx, cy, rx, ry, 0.3));
var FACE_PATH = fluffContour(60, 61, 37, 27.5, 0.35);
var NEUTRAL = { mood: "neutral", blink: 0, lookX: 0, lookY: 0, blush: 0, dilate: 0, lid: 0 };
function faceAttributes(face) {
  const mood = face.mood;
  const surprised = mood === "surprised";
  const blinking = face.blink >= 0.5 && mood !== "happy" && mood !== "dizzy";
  const eyesShut = mood === "happy" || mood === "sleepy" || mood === "dizzy" || blinking;
  const openY = surprised ? 1.1 : 1;
  const openX = surprised ? 1.08 : 1;
  const k = (surprised ? 0.8 : 1) * (1 + face.dilate * 0.14);
  const eyes = PET_EYES.map((e) => {
    const dx = face.lookX * 4.2 + e.lean * (1 - Math.abs(face.lookX)) * 0.9;
    const dy = face.lookY * 5.2 - 0.8;
    return {
      open: `translate(${e.cx} ${e.cy}) scale(${openX.toFixed(3)} ${openY.toFixed(3)}) translate(${-e.cx} ${-e.cy})`,
      pupil: `translate(${(e.cx + dx).toFixed(2)} ${(e.cy + dy).toFixed(2)}) scale(${k.toFixed(3)})`
    };
  });
  return {
    mood,
    eyes,
    eyesShut,
    happyArcs: mood === "happy",
    closedArcs: mood === "sleepy" || blinking,
    spiral: mood === "dizzy",
    blush: (0.72 + face.blush * 0.28).toFixed(3)
  };
}
var show = (on) => on ? "" : "display:none";
function petMarkup(options = {}) {
  const uid = (options.uid ?? "").replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name) => `nurpet${uid}-${name}`;
  const url = (name) => `url(#${id(name)})`;
  const a = faceAttributes({ ...NEUTRAL, ...options.face });
  const classes = ["nur-pet", options.className].filter(Boolean).join(" ");
  const { palette: fur, iris, wear } = resolvePetLook(options.look);
  const eyes = PET_EYES.map((e, i) => {
    const at = a.eyes[i];
    return `<g class="np-eye">
<clipPath id="${id(`eye${i}`)}"><ellipse cx="${e.cx}" cy="${e.cy}" rx="${EYE_RX}" ry="${EYE_RY}"/></clipPath>
<g class="np-open" transform="${at.open}" style="${show(!a.eyesShut)}">
<ellipse cx="${e.cx}" cy="${e.cy}" rx="${EYE_RX}" ry="${EYE_RY}" fill="${url("white")}"/>
<g clip-path="${url(`eye${i}`)}"><g class="np-pupil" transform="${at.pupil}">
<circle r="${IRIS_R}" fill="${url("iris")}"/><circle r="${(IRIS_R * 0.62).toFixed(2)}" fill="#040202"/>
<circle cx="2.9" cy="-3.3" r="2.6" fill="#FFFFFF"/><circle cx="-2.7" cy="3" r="1.15" fill="#FFFFFF" opacity="0.85"/>
</g></g>
</g>
<path class="np-arc-happy" d="M${e.cx - 8} ${e.cy + 3}Q${e.cx} ${e.cy - 8.5} ${e.cx + 8} ${e.cy + 3}" fill="none" stroke="#FFFDF9" stroke-width="3.3" stroke-linecap="round" style="${show(a.happyArcs)}"/>
<path class="np-arc-closed" d="M${e.cx - 8} ${e.cy - 0.5}Q${e.cx} ${e.cy + 6.5} ${e.cx + 8} ${e.cy - 0.5}" fill="none" stroke="#FFFDF9" stroke-width="3.3" stroke-linecap="round" style="${show(a.closedArcs)}"/>
<path class="np-spiral" d="${spiral(e.cx, e.cy, 9)}" fill="none" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round" style="${show(a.spiral)}"><animateTransform attributeName="transform" type="rotate" from="0 ${e.cx} ${e.cy}" to="360 ${e.cx} ${e.cy}" dur="0.9s" begin="${a.spiral ? "0s" : "indefinite"}" repeatCount="indefinite"/></path>
</g>`;
  }).join("\n");
  const root = `<svg xmlns="http://www.w3.org/2000/svg" class="${classes}" viewBox="${options.viewBox ?? PET_VIEWBOX}" shape-rendering="geometricPrecision" aria-hidden="true" focusable="false" data-mood="${a.mood}">`;
  const bodyDefs = [
    `<radialGradient id="${id("body")}" gradientUnits="userSpaceOnUse" cx="46" cy="24" r="104"><stop offset="0" stop-color="${fur.body[0]}"/><stop offset="0.46" stop-color="${fur.body[1]}"/><stop offset="0.8" stop-color="${fur.body[2]}"/><stop offset="1" stop-color="${fur.body[3]}"/></radialGradient>`,
    `<radialGradient id="${id("billow")}" cx="38%" cy="28%" r="76%"><stop offset="0" stop-color="${fur.billow[0]}" stop-opacity="0.98"/><stop offset="0.38" stop-color="${fur.billow[1]}" stop-opacity="0.82"/><stop offset="0.72" stop-color="${fur.billow[2]}" stop-opacity="0.3"/><stop offset="1" stop-color="${fur.billow[2]}" stop-opacity="0"/></radialGradient>`,
    `<radialGradient id="${id("light")}"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`,
    `<clipPath id="${id("silhouette")}">${[...LOBE_PATHS, ...PUFF_PATHS].map((d) => `<path d="${d}"/>`).join("")}</clipPath>`,
    `<radialGradient id="${id("under")}" gradientUnits="userSpaceOnUse" cx="60" cy="112" r="46"><stop offset="0" stop-color="${fur.under}" stop-opacity="0.55"/><stop offset="1" stop-color="${fur.under}" stop-opacity="0"/></radialGradient>`,
    `<radialGradient id="${id("face")}" cx="50%" cy="40%" r="64%"><stop offset="0" stop-color="#0A0605"/><stop offset="0.76" stop-color="#110A07"/><stop offset="1" stop-color="#3D2418"/></radialGradient>`
  ];
  const faceDefs = [
    `<radialGradient id="${id("white")}" cx="42%" cy="34%" r="70%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.8" stop-color="#FBF6EF"/><stop offset="1" stop-color="#E9DED2"/></radialGradient>`,
    `<radialGradient id="${id("iris")}" cx="50%" cy="62%" r="58%"><stop offset="0" stop-color="${iris[0]}"/><stop offset="0.65" stop-color="${iris[1]}"/><stop offset="1" stop-color="${iris[2]}"/></radialGradient>`,
    `<radialGradient id="${id("blush")}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F47A86" stop-opacity="0.95"/><stop offset="1" stop-color="#F47A86" stop-opacity="0"/></radialGradient>`
  ];
  const body = [
    `<g fill="${url("body")}">${[...LOBE_PATHS, ...PUFF_PATHS].map((d) => `<path d="${d}"/>`).join("")}</g>`,
    `<g fill="${url("billow")}">${BILLOW_PATHS.map((d) => `<path d="${d}"/>`).join("")}</g>`,
    `<g fill="${url("light")}">${LOBES.slice(1).map(([cx, cy, rx, ry = rx]) => `<ellipse cx="${(cx - rx * 0.14).toFixed(2)}" cy="${(cy - ry * 0.2).toFixed(2)}" rx="${(rx * 0.74).toFixed(2)}" ry="${(ry * 0.62).toFixed(2)}"/>`).join("")}</g>`,
    `<ellipse cx="60" cy="98" rx="46" ry="18" fill="${url("under")}" clip-path="${url("silhouette")}"/>`,
    `<path d="${FACE_PATH}" fill="${url("face")}"/>`
  ];
  const face = [
    `<g class="np-blush" style="opacity:${a.blush}"><ellipse cx="30.5" cy="76.5" rx="8.6" ry="5" fill="${url("blush")}"/><ellipse cx="89.5" cy="76.5" rx="8.6" ry="5" fill="${url("blush")}"/></g>`,
    `${eyes}${wear ? `
<g class="np-wear">${wear}</g>` : ""}`
  ];
  const defs = options.part === "body" ? bodyDefs : options.part === "face" ? faceDefs : [...bodyDefs, ...faceDefs];
  const layers = options.part === "body" ? body : options.part === "face" ? face : [...body, ...face];
  return [root, "<defs>", ...defs, "</defs>", ...layers, "</svg>"].join("\n");
}
function bindPetArt(root) {
  const svg = root.matches("svg.nur-pet") ? root : root.querySelector("svg.nur-pet");
  if (!svg) throw new Error("bindPetArt: no pet markup under this element");
  const all = (selector) => Array.from(svg.querySelectorAll(selector));
  const opens = all(".np-open");
  const pupils = all(".np-pupil");
  const happy = all(".np-arc-happy");
  const closed = all(".np-arc-closed");
  const spirals = all(".np-spiral");
  const spins = spirals.map((el) => el.querySelector("animateTransform"));
  let spinning = spirals.some((el) => el.style.display !== "none");
  const spin = (on) => {
    if (on === spinning) return;
    spinning = on;
    for (const anim of spins) {
      if (on) anim?.beginElement?.();
      else anim?.endElement?.();
    }
  };
  const blush = svg.querySelector(".np-blush");
  const set = (el, name, value) => {
    if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
  };
  const display = (el, on) => {
    if (el && el.style.display === "none" === on) el.style.display = on ? "" : "none";
  };
  return {
    draw(face) {
      const a = faceAttributes(face);
      if (svg.getAttribute("data-mood") !== a.mood) svg.setAttribute("data-mood", a.mood);
      opens.forEach((el, i) => {
        display(el, !a.eyesShut);
        set(el, "transform", a.eyes[i].open);
      });
      pupils.forEach((el, i) => set(el, "transform", a.eyes[i].pupil));
      happy.forEach((el) => display(el, a.happyArcs));
      closed.forEach((el) => display(el, a.closedArcs));
      spirals.forEach((el) => display(el, a.spiral));
      spin(a.spiral);
      if (blush && blush.style.opacity !== a.blush) blush.style.opacity = a.blush;
    }
  };
}
export {
  PET_EYES,
  PET_EYE_CENTER,
  PET_VIEWBOX,
  bindPetArt,
  faceAttributes,
  fluffContour,
  petMarkup
};
