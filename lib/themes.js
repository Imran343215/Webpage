// Theme registry. Visual tokens live in app/themes.css (keyed by data-theme);
// this file holds the metadata used by the admin gallery and the hero canvas.
export const DEFAULT_THEME = process.env.NEXT_PUBLIC_DEFAULT_THEME || "nexus";

export const THEMES = [
  {
    id: "nexus",
    name: "Neon Nexus",
    tagline: "Violet–cyan glow with a living particle network that reacts to your cursor.",
    mood: "Futuristic SaaS",
    fx: "Interactive constellation",
    swatch: ["#7c5cff", "#00d4ff", "#ff5fb0"],
  },
  {
    id: "terminal",
    name: "Matrix Terminal",
    tagline: "Hacker-green monospace with cascading code rain and scanlines.",
    mood: "Developer-first",
    fx: "Code rain",
    swatch: ["#39ff88", "#b6ff3c", "#ffc400"],
  },
  {
    id: "aurora",
    name: "Aurora Glass",
    tagline: "Frosted glass panels under slow, shimmering northern-lights ribbons.",
    mood: "Premium & calm",
    fx: "Aurora ribbons",
    swatch: ["#38bdf8", "#34d399", "#a78bfa"],
  },
  {
    id: "solar",
    name: "Solar Flare",
    tagline: "Molten orange on charcoal with a Perlin flow-field of glowing streams.",
    mood: "Bold & energetic",
    fx: "Flow-field particles",
    swatch: ["#ff6a2b", "#ffc43d", "#ff3b5c"],
  },
  {
    id: "ivory",
    name: "Ivory Editorial",
    tagline: "Light, brutalist and typographic — hard shadows and kinetic geometry.",
    mood: "Agency / editorial",
    fx: "Kinetic shapes",
    swatch: ["#ff461e", "#283cff", "#14110f"],
  },
  {
    id: "synth",
    name: "Synthwave Grid",
    tagline: "Retro-future sunset over an endless neon perspective grid.",
    mood: "Retro-futurist",
    fx: "3D neon grid",
    swatch: ["#ff2e97", "#00f0ff", "#ffd600"],
  },
];

export const THEME_IDS = THEMES.map((t) => t.id);
export const isTheme = (id) => THEME_IDS.includes(id);
