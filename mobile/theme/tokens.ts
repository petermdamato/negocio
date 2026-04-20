/**
 * Negocio design tokens — aligned with web “coming soon” (#007BA7) and mascot teal accent.
 */
export const tokens = {
  primary: '#007BA7',
  primaryDark: '#005f82',
  accentMascotTeal: '#4A8B9C',
  background: '#F4F8FA',
  surface: '#FFFFFF',
  text: '#1A2B2E',
  textMuted: '#5C6F73',
  border: '#D5E2E6',
  success: '#2E7D4A',
  warning: '#B8860B',
  danger: '#C62828',
  grainOpacity: 0.08,
} as const;

export type Tokens = typeof tokens;
