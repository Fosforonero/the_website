// Shared shape for the two app landing pages (GhostLidar, Forma3D).
// One switch governs the launch: fill `stores` with the real listing URLs and
// the pages show the buttons, the badge turns LIVE and JSON-LD gains `offers`.
// Until then nothing on the page claims the app can be bought (fail loud, never fake).
import type { Locale } from "@/lib/site";

export type AppId = "ghostlidar" | "forma3d";
export type FigureId = "stacking" | "night" | "sounds" | "sonar" | "sampling" | "coverage" | "walls";

export type Study = { ref: string; url: string; note: string };
export type Faq = { q: string; a: string };

export type AppCopy = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  answer: string;
  features: { t: string; d: string }[];
  shots: { file: string; alt: string; cap: string }[];
  how: { t: string; d: string; figure?: FigureId; caption?: string }[];
  limits: string[];
  specs: { k: string; ios: string; android: string }[];
  privacy: string[];
  faq: Faq[];
  studies: Study[];
  posts: string[];
};

export type AppInfo = {
  id: AppId;
  name: string;
  category: string;
  updated: string;
  price: { launch: number; later: number };
  stores: { apple?: string; google?: string };
  copy: Record<Locale, AppCopy>;
};

export const LEGAL_SLUGS = {
  privacy: { it: "privacy", en: "privacy" },
  terms: { it: "termini", en: "terms" },
  support: { it: "assistenza", en: "support" },
} as const;
export type LegalKind = keyof typeof LEGAL_SLUGS;

export function appPath(id: AppId, locale: Locale, legal?: LegalKind): string {
  const base = locale === "it" ? `/${id}` : `/en/${id}`;
  return legal ? `${base}/${LEGAL_SLUGS[legal][locale]}` : base;
}
export function euro(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "it" ? "it-IT" : "en-IE", { style: "currency", currency: "EUR" }).format(value);
}
