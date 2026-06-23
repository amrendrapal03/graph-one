// src/data/companies-home.ts
// Data for the rebuilt /startups (Companies Home) page.
// Built incrementally, section by section, to match the new design reference.

export type BadgeColor = "coral"|"blue"|"green"|"purple"|"amber"|"teal"|"pink"|"orange"|"gray"|"indigo";

// ── Section 1: Hero — category pills ──────────────────────────
export type HeroCategoryPill = {
  id: string;
  label: string;
  icon: "agents" | "coding" | "search" | "video" | "voice" | "infra";
};

export const HERO_CATEGORY_PILLS: HeroCategoryPill[] = [
  { id: "ai-agents",        label: "AI Agents",         icon: "agents" },
  { id: "ai-coding",        label: "AI Coding",         icon: "coding" },
  { id: "ai-search",        label: "AI Search",         icon: "search" },
  { id: "ai-video",         label: "AI Video",          icon: "video"  },
  { id: "ai-voice",         label: "AI Voice",          icon: "voice"  },
  { id: "ai-infrastructure",label: "AI Infrastructure", icon: "infra"  },
];