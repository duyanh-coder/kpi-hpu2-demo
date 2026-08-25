/**
 * HPU2 KPI Demo - UI Theme Tokens
 * Reuse these semantic keys instead of hard-coding colors in feature pages.
 */
export const UI_THEME = {
  brand: {
    primary: "#8F3029",
    primaryDark: "#6F211D",
    primarySoft: "#F8ECEA",
  },

  feature: {
    giaoViec: {
      accent: "#B65B2D",
      soft: "#FFF0E8",
      shadow: "rgba(182, 91, 45, 0.18)",
    },
    dangKy: {
      accent: "#2F7D68",
      soft: "#EAF7F1",
      shadow: "rgba(47, 125, 104, 0.18)",
    },
    danhGia: {
      accent: "#4B68A8",
      soft: "#EEF2FF",
      shadow: "rgba(75, 104, 168, 0.18)",
    },
    mucTieu: {
      accent: "#8A5E9E",
      soft: "#F6EFF9",
      shadow: "rgba(138, 94, 158, 0.18)",
    },
    thietLap: {
      accent: "#5F7487",
      soft: "#EEF3F6",
      shadow: "rgba(95, 116, 135, 0.18)",
    },
    baoCao: {
      accent: "#B0872F",
      soft: "#FFF8E6",
      shadow: "rgba(176, 135, 47, 0.18)",
    },
  },
} as const;

export type FeatureThemeKey = keyof typeof UI_THEME.feature;
