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
  {
    id: "obsidian",
    name: "Obsidian Atelier",
    tagline: "Velvet charcoal, burnished gold and a warm, fluid glow.",
    mood: "Luxury & craft",
    fx: "Golden flow field",
    swatch: ["#d6a85f", "#fff0c2", "#a76b3d"],
  },
  {
    id: "glacier",
    name: "Glacier Light",
    tagline: "An airy ice-blue canvas with crisp type and glassy highlights.",
    mood: "Clean & confident",
    fx: "Aurora ice ribbons",
    swatch: ["#176b9b", "#45c8d8", "#9aa9f5"],
  },
  {
    id: "verdant",
    name: "Verdant Studio",
    tagline: "Deep evergreen, fresh mint and a living, organic rhythm.",
    mood: "Natural & considered",
    fx: "Living forest network",
    swatch: ["#52d29b", "#c5e87c", "#e7b86c"],
  },
  {
    id: "coral",
    name: "Coral Bloom",
    tagline: "Playful coral and apricot against a rich, inky plum backdrop.",
    mood: "Expressive & warm",
    fx: "Kinetic bloom shapes",
    swatch: ["#ff766b", "#ffc27d", "#d88cfa"],
  },
  {
    id: "cobalt",
    name: "Cobalt Current",
    tagline: "Electric blue, bright aqua and a sharp, forward-looking grid.",
    mood: "Digital & dynamic",
    fx: "Cobalt horizon grid",
    swatch: ["#4c7dff", "#39e2ff", "#a98aff"],
  },
];

export const THEME_IDS = THEMES.map((t) => t.id);
export const isTheme = (id) => THEME_IDS.includes(id);
