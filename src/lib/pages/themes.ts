import type { PageThemeKey } from "./schema";

export interface PageThemeTokens {
  key: PageThemeKey;
  name: string;
  description: string;
  swatchBg: string;
  swatchAccent: string;
  // Shared page tokens ensuring all combined sections look unified
  pageBg: string;
  pageText: string;
  mutedText: string;
  cardBg: string;
  tintedBg: string;
  heroWashStyle: React.CSSProperties;
  closingWashStyle: React.CSSProperties;
  border: string;
  strongBorder: string;
  badgeBg: string;
  badgeText: string;
  primaryBtnBg: string;
  primaryBtnText: string;
  secondaryBtnBg: string;
  secondaryBtnText: string;
  placeholderVisualBg: string;
}

export const PAGE_THEMES: Record<PageThemeKey, PageThemeTokens> = {
  sky: {
    key: "sky",
    name: "Daylight Sky",
    description: "Mineral paper, airy sky wash, and crisp citron accents.",
    swatchBg: "#d8ecfc",
    swatchAccent: "#e7ef95",
    pageBg: "#f9faf7",
    pageText: "#1a2023",
    mutedText: "#5d686d",
    cardBg: "#fefefb",
    tintedBg: "#eff4f5",
    heroWashStyle: {
      backgroundImage:
        "radial-gradient(ellipse 85% 65% at 50% -10%, rgba(196, 229, 252, 0.88) 0%, rgba(216, 236, 252, 0.45) 48%, rgba(249, 250, 247, 0) 82%), linear-gradient(180deg, #e0f0fc 0%, #f1f7fa 45%, #f9faf7 100%)",
    },
    closingWashStyle: {
      backgroundImage:
        "linear-gradient(180deg, #f9faf7 0%, #ebf5fc 55%, #dceefc 100%)",
    },
    border: "#dde3e4",
    strongBorder: "#1a2023",
    badgeBg: "#e7ef95",
    badgeText: "#1a2023",
    primaryBtnBg: "#1a2023",
    primaryBtnText: "#fefefb",
    secondaryBtnBg: "#fefefb",
    secondaryBtnText: "#1a2023",
    placeholderVisualBg: "linear-gradient(135deg, #e2f0fb 0%, #eef4e8 100%)",
  },
  sage: {
    key: "sage",
    name: "Botanical Sage",
    description: "Calm architectural stone, soft sage tint, and deep forest ink.",
    swatchBg: "#e5ece2",
    swatchAccent: "#d9e8b5",
    pageBg: "#f8f9f6",
    pageText: "#19211c",
    mutedText: "#59655d",
    cardBg: "#fdfefb",
    tintedBg: "#edf1ea",
    heroWashStyle: {
      backgroundImage:
        "radial-gradient(ellipse 85% 65% at 50% -10%, rgba(213, 228, 207, 0.85) 0%, rgba(237, 241, 234, 0.45) 50%, rgba(248, 249, 246, 0) 82%), linear-gradient(180deg, #e6ede2 0%, #f2f5ef 48%, #f8f9f6 100%)",
    },
    closingWashStyle: {
      backgroundImage:
        "linear-gradient(180deg, #f8f9f6 0%, #eef2eb 55%, #e2eadc 100%)",
    },
    border: "#dce2d8",
    strongBorder: "#19211c",
    badgeBg: "#dce9b5",
    badgeText: "#19211c",
    primaryBtnBg: "#19211c",
    primaryBtnText: "#fdfefb",
    secondaryBtnBg: "#fdfefb",
    secondaryBtnText: "#19211c",
    placeholderVisualBg: "linear-gradient(135deg, #e6ede2 0%, #f0f3e3 100%)",
  },
  sand: {
    key: "sand",
    name: "Warm Linen",
    description: "Editorial limestone paper, warm sand surfaces, and espresso ink.",
    swatchBg: "#efe8dc",
    swatchAccent: "#e6d3a7",
    pageBg: "#faf8f4",
    pageText: "#201d1a",
    mutedText: "#686159",
    cardBg: "#fffefb",
    tintedBg: "#f2ede4",
    heroWashStyle: {
      backgroundImage:
        "radial-gradient(ellipse 85% 65% at 50% -10%, rgba(235, 224, 205, 0.88) 0%, rgba(242, 237, 228, 0.45) 50%, rgba(250, 248, 244, 0) 82%), linear-gradient(180deg, #efe7d8 0%, #f6f2ea 48%, #faf8f4 100%)",
    },
    closingWashStyle: {
      backgroundImage:
        "linear-gradient(180deg, #faf8f4 0%, #f4eee4 55%, #ebe2d2 100%)",
    },
    border: "#e4ddd2",
    strongBorder: "#201d1a",
    badgeBg: "#ead9b0",
    badgeText: "#201d1a",
    primaryBtnBg: "#201d1a",
    primaryBtnText: "#fffefb",
    secondaryBtnBg: "#fffefb",
    secondaryBtnText: "#201d1a",
    placeholderVisualBg: "linear-gradient(135deg, #efe7d8 0%, #f5efe4 100%)",
  },
  slate: {
    key: "slate",
    name: "Midnight Studio",
    description: "Deep studio charcoal, quiet graphite surfaces, and citron highlights.",
    swatchBg: "#1c2428",
    swatchAccent: "#e7ef95",
    pageBg: "#12171a",
    pageText: "#f3f6f7",
    mutedText: "#95a3aa",
    cardBg: "#181f23",
    tintedBg: "#1d262b",
    heroWashStyle: {
      backgroundImage:
        "radial-gradient(ellipse 85% 60% at 50% -10%, rgba(44, 70, 86, 0.6) 0%, rgba(24, 31, 35, 0.2) 55%, rgba(18, 23, 26, 0) 85%), linear-gradient(180deg, #192329 0%, #141a1e 50%, #12171a 100%)",
    },
    closingWashStyle: {
      backgroundImage:
        "linear-gradient(180deg, #12171a 0%, #172026 55%, #1d2a32 100%)",
    },
    border: "#283339",
    strongBorder: "#e7ef95",
    badgeBg: "#e7ef95",
    badgeText: "#12171a",
    primaryBtnBg: "#e7ef95",
    primaryBtnText: "#12171a",
    secondaryBtnBg: "#1d262b",
    secondaryBtnText: "#f3f6f7",
    placeholderVisualBg: "linear-gradient(135deg, #1f2b32 0%, #253028 100%)",
  },
};
