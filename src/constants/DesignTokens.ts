/**
 * Production-Grade Design System Tokens
 * Modern, scalable, and clean design language
 */

// ==================== COLOR TOKENS ====================
export const DesignTokens = {
  colors: {
    // Primary Brand
    primary: {
      50: "#FFF7ED",
      100: "#FFEDD5",
      200: "#FED7AA",
      300: "#FDBA74",
      400: "#FB923C",
      500: "#F97316",
      600: "#EA580C",
      700: "#C2410C",
      800: "#9A3412",
      900: "#7C2D12",
    },

    // Secondary
    secondary: {
      50: "#ECFDF5",
      100: "#D1FAE5",
      200: "#A7F3D0",
      300: "#6EE7B7",
      400: "#34D399",
      500: "#10B981",
      600: "#059669",
      700: "#047857",
      800: "#065F46",
      900: "#064E3B",
    },

    // Neutral
    neutral: {
      50: "#FAFAF9",
      100: "#F5F5F4",
      200: "#E7E5E4",
      300: "#D6D3D1",
      400: "#A8A29E",
      500: "#78716C",
      600: "#57534E",
      700: "#44403C",
      800: "#292524",
      900: "#1C1917",
    },

    // Semantic
    success: {
      50: "#D1FAE5",
      100: "#A7F3D0",
      200: "#6EE7B7",
      300: "#34D399",
      400: "#10B981",
      500: "#059669",
      600: "#047857",
      700: "#065F46",
      light: "#D1FAE5",
      main: "#10B981",
      dark: "#065F46",
    },
    warning: {
      50: "#FEF3C7",
      100: "#FDE68A",
      200: "#FCD34D",
      300: "#FBBF24",
      400: "#F59E0B",
      500: "#D97706",
      600: "#B45309",
      700: "#92400E",
      light: "#FEF3C7",
      main: "#F59E0B",
      dark: "#92400E",
    },
    error: {
      50: "#FEE2E2",
      100: "#FECACA",
      200: "#FCA5A5",
      300: "#F87171",
      400: "#EF4444",
      500: "#DC2626",
      600: "#B91C1C",
      700: "#991B1B",
      light: "#FEE2E2",
      main: "#EF4444",
      dark: "#991B1B",
    },
    info: {
      50: "#DBEAFE",
      100: "#BFDBFE",
      200: "#93C5FD",
      300: "#60A5FA",
      400: "#3B82F6",
      500: "#2563EB",
      600: "#1D4ED8",
      700: "#1E40AF",
      light: "#DBEAFE",
      main: "#3B82F6",
      dark: "#1E40AF",
    },

    // Surfaces
    background: {
      default: "#FFFFFF",
      secondary: "#FAFAF9",
      tertiary: "#F5F5F4",
    },
    surface: { default: "#FFFFFF", elevated: "#FFFFFF" },
    text: {
      primary: "#1C1917",
      secondary: "#57534E",
      tertiary: "#A8A29E",
      disabled: "#D6D3D1",
    },
    border: { default: "#E7E5E4", light: "#F5F5F4", dark: "#D6D3D1" },
  },

  spacing: {
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  typography: {
    size: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      "2xl": 24,
      "3xl": 28,
      "4xl": 32,
    },
    weight: {
      light: "300",
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
  },

  radius: { sm: 4, base: 8, md: 12, lg: 16, xl: 20, full: 9999 },

  elevation: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 6,
    },
  },
};

export default DesignTokens;
