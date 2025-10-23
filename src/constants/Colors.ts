/**
 * Indian Ayurveda-inspired color palette
 * Blending ancient wisdom with modern design
 */
export const Colors = {
  // Sacred Indian Colors - Primary Palette
  sacred: {
    saffron: "#FF6B35", // Vibrant saffron (more eye-pleasing)
    turmeric: "#F4A300", // Rich turmeric gold
    tulsi: "#0A8754", // Deep tulsi green
    kumkum: "#C41E3A", // Rich kumkum red
    sandalwood: "#F7E7CE", // Soft sandalwood cream
    lotus: "#FFB6C1", // Delicate lotus pink
    vermillion: "#E53E3E", // Sacred vermillion red
    lotuspink: "#FF69B4", // Vibrant lotus pink
  },

  // Vata Dosha (Air + Space) - Warm, grounding tones
  vata: {
    50: "#FFF5EB",
    100: "#FFE8D6",
    200: "#FFD1AD",
    300: "#FFB885",
    400: "#FF9F5C",
    500: "#FF6B35", // Primary saffron
    600: "#E65A28",
    700: "#CC491C",
    800: "#B33811",
    900: "#8A2C0D",
  },

  // Pitta Dosha (Fire + Water) - Cooling, calming greens
  pitta: {
    50: "#E8F8F2",
    100: "#D1F1E5",
    200: "#A3E3CB",
    300: "#75D5B1",
    400: "#47C797",
    500: "#0A8754", // Deep tulsi green
    600: "#087543",
    700: "#066332",
    800: "#045121",
    900: "#023F19",
  },

  // Kapha Dosha (Earth + Water) - Energizing, warm golds
  kapha: {
    50: "#FFF9E6",
    100: "#FFF2CC",
    200: "#FFE599",
    300: "#FFD966",
    400: "#FFCC33",
    500: "#F4A300", // Rich turmeric gold
    600: "#DB9200",
    700: "#C28200",
    800: "#A97200",
    900: "#8F6100",
  },

  // Neutral tones with warm Indian aesthetic
  neutral: {
    50: "#FDFCFA", // Soft warm white
    100: "#F8F6F3", // Light sandalwood
    200: "#ECE8E1",
    300: "#D9D3C8",
    400: "#B8B0A1",
    500: "#8F8777",
    600: "#6E6658",
    700: "#4D453B",
    800: "#332E27",
    900: "#1F1C18",
  },

  // Accent colors for variety
  accent: {
    terracotta: "#D4664A", // Warm terracotta
    henna: "#A0522D", // Deep henna brown
    marigold: "#FFA500", // Bright marigold
    peacock: "#0C7FA8", // Rich peacock blue
    ruby: "#D4145A", // Deep ruby red
  },

  // Background colors
  background: {
    primary: "#FDFCFA", // Soft warm white
    sandalwood: "#F7E7CE", // Sandalwood cream
    lotus: "#FFF9F5", // Lotus cream
    earth: "#F0E9DD", // Warm earth tone
  },

  // System colors
  white: "#FFFFFF",
  black: "#1F1C18",
  success: "#0A8754", // Deep tulsi green
  warning: "#F4A300", // Turmeric gold
  error: "#C41E3A", // Kumkum red
  info: "#0C7FA8", // Peacock blue
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999, // Pill-shaped buttons
};

export const Shadows = {
  sm: {
    shadowColor: "#1A1410",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#1A1410",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: "#1A1410",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  neumorphic: {
    shadowColor: "#1A1410",
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
};

// Typography - Supporting Devanagari script
export const Typography = {
  lineHeight: {
    tight: 1.2,
    normal: 1.6,
    relaxed: 1.8,
  },
  fontFamily: {
    primary: "System", // Will use Hind/Noto Sans Devanagari when added
    secondary: "System",
    devanagari: "Hind",
  },
};
