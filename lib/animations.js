// Animation library: 3 hero backgrounds + 7 site-wide effects (10 new animations),
// plus the theme backgrounds that can also be picked as the hero.

export const HERO_OPTIONS = [
  { id: "default", name: "Theme default", desc: "Use the active theme's own background.", fx: false },
  { id: "knot", name: "Quantum Knot", desc: "A rotating 3D wireframe torus knot that you steer with the mouse.", fx: true, wow: true },
  { id: "warp", name: "Hyperspace Warp", desc: "A starfield that jumps to light-speed when visitors scroll.", fx: true, wow: true },
  { id: "helix", name: "DNA Helix", desc: "A glowing double helix of particles with rungs and drifting dust.", fx: true, wow: true },
  { id: "nexus", name: "Neon Nexus", desc: "Interactive constellation network.", fx: true },
  { id: "terminal", name: "Code Rain", desc: "Cascading code that lights up near the cursor.", fx: true },
  { id: "aurora", name: "Aurora Ribbons", desc: "Slow, shimmering northern lights.", fx: true },
  { id: "solar", name: "Flow Field", desc: "Thousands of particles riding a noise field.", fx: true },
  { id: "ivory", name: "Kinetic Shapes", desc: "Geometric shapes with mouse physics.", fx: true },
  { id: "synth", name: "Neon Grid", desc: "Retro sun over an endless perspective grid.", fx: true },
];

export const EFFECTS = [
  { id: "trail", name: "Comet Cursor Trail", cat: "Cursor", icon: "spark", desc: "A glowing comet tail follows every mouse movement." },
  { id: "blob", name: "Liquid Cursor", cat: "Cursor", icon: "play", desc: "A dot and ring that stretch, then swell over links and buttons." },
  { id: "burst", name: "Click Burst", cat: "Click", icon: "bolt", desc: "Sparks and a shockwave explode wherever visitors click." },
  { id: "tilt", name: "3D Glare Tilt", cat: "Cards", icon: "layers", desc: "Cards tilt in 3D toward the cursor with a moving light glare." },
  { id: "decode", name: "Text Decode", cat: "Text", icon: "code", desc: "Section headings scramble like a decrypting terminal, then resolve." },
  { id: "skew", name: "Elastic Scroll", cat: "Scroll", icon: "chart", desc: "Sections stretch and skew with scroll speed, then snap back." },
  { id: "intro", name: "Cinematic Intro", cat: "Intro", icon: "rocket", desc: "A logo curtain with a loading counter opens on the first visit." },
];

export const EFFECT_IDS = EFFECTS.map((e) => e.id);
export const HERO_IDS = HERO_OPTIONS.map((h) => h.id);

export const DEFAULT_ANIM = { hero: "default", effects: ["trail", "tilt", "decode"] };

export const PRESETS = [
  { id: "subtle", name: "Subtle", hero: "default", effects: ["tilt"] },
  { id: "balanced", name: "Balanced", hero: "default", effects: ["trail", "tilt", "decode"] },
  { id: "wow", name: "Maximum wow", hero: "knot", effects: ["trail", "blob", "burst", "tilt", "decode", "skew", "intro"] },
];

export function normalizeAnim(input) {
  const hero = HERO_IDS.includes(input?.hero) ? input.hero : DEFAULT_ANIM.hero;
  const list = Array.isArray(input?.effects) ? input.effects : DEFAULT_ANIM.effects;
  const effects = EFFECT_IDS.filter((id) => list.includes(id));
  return { hero, effects };
}
