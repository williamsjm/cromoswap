/**
 * Design Tokens for CromoSwap
 * Encodes the visual and animation language of the application
 */

export const easing = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
  snappy: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const duration = {
  pressFeedback: 100,
  tooltip: 125,
  dropdown: 200,
  modal: 300,
  chat: 150,
  toast: 200,
} as const;

export const colors = {
  primary: '#2563eb',
  success: '#10b981',
  warning: '#f59e0b',
  destructive: '#ef4444',
  rarity: {
    ultra_rara: '#9333ea',
    rara: '#db2777',
    escasa: '#0891b2',
    comun: '#6b7280',
  },
  neutral: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
} as const;

export const typography = {
  display: {
    fontSize: '48px',
    lineHeight: '56px',
  },
  h1: {
    fontSize: '36px',
    lineHeight: '44px',
  },
  h2: {
    fontSize: '28px',
    lineHeight: '36px',
  },
  h3: {
    fontSize: '20px',
    lineHeight: '28px',
  },
  bodyLarge: {
    fontSize: '16px',
    lineHeight: '24px',
  },
  body: {
    fontSize: '14px',
    lineHeight: '21px',
  },
  small: {
    fontSize: '12px',
    lineHeight: '18px',
  },
  code: {
    fontSize: '12px',
    lineHeight: '18px',
  },
} as const;

export const rarityTiers = {
  ultra_rara: { label: 'Ultra rara', range: '≥ 85', color: colors.rarity.ultra_rara },
  rara: { label: 'Rara', range: '65–84', color: colors.rarity.rara },
  escasa: { label: 'Escasa', range: '40–64', color: colors.rarity.escasa },
  comun: { label: 'Común', range: '< 40', color: colors.rarity.comun },
} as const;

/**
 * CSS variables object for use in Tailwind/CSS
 */
export const cssVariables = {
  '--ease-out': easing.out,
  '--ease-in-out': easing.inOut,
  '--ease-drawer': easing.drawer,
  '--ease-snappy': easing.snappy,
} as const;
