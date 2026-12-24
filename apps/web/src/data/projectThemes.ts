export type ProjectTheme = {
  accent: string;
  accentAlt: string;
  onAccent: string;
};

const DEFAULT_THEME: ProjectTheme = {
  accent: "#ff6b00",
  accentAlt: "#ff9a00",
  onAccent: "#1a0a00",
};

const PROJECT_THEMES: Record<string, ProjectTheme> = {
  "turmeric-arc": {
    accent: "#8d6b3a",
    accentAlt: "#c4a46a",
    onAccent: "#fff8ee",
  },
  "dream-drive-car-rental": {
    accent: "#2f5f9a",
    accentAlt: "#4d7eb8",
    onAccent: "#ffffff",
  },
  "sona-paisa": {
    accent: "#c4922a",
    accentAlt: "#1f6b45",
    onAccent: "#1a1408",
  },
  scanpubs: {
    accent: "#7a5af0",
    accentAlt: "#c084fc",
    onAccent: "#ffffff",
  },
  "real-estate-portfolio": {
    accent: "#4f4a43",
    accentAlt: "#8a8176",
    onAccent: "#ffffff",
  },
  digiborr: {
    accent: "#f06a45",
    accentAlt: "#2563eb",
    onAccent: "#ffffff",
  },
  "paisa-solutions": {
    accent: "#4f46e5",
    accentAlt: "#7c3aed",
    onAccent: "#ffffff",
  },
  namokashirudraksh: {
    accent: "#2563eb",
    accentAlt: "#dc2626",
    onAccent: "#ffffff",
  },
  "sthulas-ecommerce": {
    accent: "#8f2d3c",
    accentAlt: "#2a2a2a",
    onAccent: "#ffffff",
  },
  "leatherkart-ecommerce": {
    accent: "#8a5a32",
    accentAlt: "#c4a484",
    onAccent: "#fff8f1",
  },
  cricrumble: {
    accent: "#0f766e",
    accentAlt: "#14b8a6",
    onAccent: "#ffffff",
  },
  influventure: {
    accent: "#db2777",
    accentAlt: "#f472b6",
    onAccent: "#ffffff",
  },
  "shubh-safar-car-rental": {
    accent: "#0f766e",
    accentAlt: "#14b8a6",
    onAccent: "#ffffff",
  },
  "weboku-agency": {
    accent: "#2563eb",
    accentAlt: "#38bdf8",
    onAccent: "#ffffff",
  },
  "era-digiti": {
    accent: "#7c3aed",
    accentAlt: "#a78bfa",
    onAccent: "#ffffff",
  },
};

export function getProjectTheme(slug: string): ProjectTheme {
  return PROJECT_THEMES[slug] ?? DEFAULT_THEME;
}
