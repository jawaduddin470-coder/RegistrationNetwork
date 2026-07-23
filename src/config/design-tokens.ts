export const COLORS = {
  emerald: {
    50: "#ecfdf5",
    100: "#d1fae5",
    500: "#10b981",
    600: "#059669",
    700: "#047857",
    950: "#022c22",
  },
  navy: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    800: "#1e293b",
    900: "#0f172a",
    950: "#0a0f1d",
  },
  status: {
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
  }
};

export const TYPOGRAPHY = {
  fonts: {
    heading: "var(--font-manrope), sans-serif",
    body: "var(--font-inter), sans-serif",
  },
  sizes: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    xxl: "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
  },
  weights: {
    light: "300",
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  }
};

export const SPACING = {
  1: "0.25rem", // 4px
  2: "0.5rem", // 8px
  3: "0.75rem", // 12px
  4: "1rem", // 16px
  5: "1.25rem", // 20px
  6: "1.5rem", // 24px
  8: "2rem", // 32px
  10: "2.5rem", // 40px
  12: "3rem", // 48px
  16: "4rem", // 64px
  20: "5rem", // 80px
  24: "6rem", // 96px
};

export const RADII = {
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  xxl: "24px",
  full: "9999px",
};

export const SHADOWS = {
  sm: "0 1px 2px 0 rgba(10, 15, 29, 0.05)",
  md: "0 4px 6px -1px rgba(10, 15, 29, 0.05), 0 2px 4px -2px rgba(10, 15, 29, 0.05)",
  lg: "0 10px 15px -3px rgba(10, 15, 29, 0.05), 0 4px 6px -4px rgba(10, 15, 29, 0.05)",
  xl: "0 20px 25px -5px rgba(10, 15, 29, 0.08), 0 8px 10px -6px rgba(10, 15, 29, 0.08)",
  inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
};

export const BREAKPOINTS = {
  xs: "320px",
  sm: "375px",
  iphone: "390px",
  plus: "414px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  xxl: "1440px",
  ultrawide: "1920px",
};

export const ANIMATIONS = {
  spring: {
    gentle: { type: "spring", stiffness: 200, damping: 25, mass: 0.8 },
    snappy: { type: "spring", stiffness: 300, damping: 30, mass: 0.6 },
    slow: { type: "spring", stiffness: 100, damping: 20, mass: 1 },
  },
  transitions: {
    premium: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
  }
};
