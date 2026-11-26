export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "Kira Band";
export const siteTitle = "Kira Band — The 22-gram band that writes your minutes";
export const siteDescription =
  "Kira Band — the 22-gram wearable that records any room, writes the minutes, and tracks your heart. Free AI transcription, forever.";

export type BandColor = "graphite" | "moss" | "sand";

export const COLORS: { id: BandColor; name: string; swatch: string }[] = [
  { id: "graphite", name: "Graphite", swatch: "#2a2a2e" },
  { id: "moss", name: "Moss", swatch: "#4b5a3f" },
  { id: "sand", name: "Sand", swatch: "#cfc6b8" },
];

export const COLOR_NAMES: Record<BandColor, string> = {
  graphite: "Graphite",
  moss: "Moss",
  sand: "Sand",
};

/** Where every call-to-action button outside the navbar sends people. */
export const KIRA_URL = "https://kiraai.ai";
