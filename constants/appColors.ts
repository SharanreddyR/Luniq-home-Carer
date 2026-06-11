/** Unified light green-tinted palette — 4% green opacity on white base (#27AE60 @ 4%) */
const GREEN_RGB = { r: 39, g: 174, b: 96 } as const;
const GREEN_OPACITY = 0.04;

function blendGreen(opacity: number): string {
  const r = Math.round(255 * (1 - opacity) + GREEN_RGB.r * opacity);
  const g = Math.round(255 * (1 - opacity) + GREEN_RGB.g * opacity);
  const b = Math.round(255 * (1 - opacity) + GREEN_RGB.b * opacity);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

export const APP_COLORS = {
  screenBg: blendGreen(GREEN_OPACITY),
  cardBg: '#FFFFFF',
  headerBg: '#FFFFFF',
  headerBorder: blendGreen(0.1),
  accent: '#27AE60',
  accentDark: '#219A52',
  accentLight: blendGreen(0.1),
  chipBg: blendGreen(0.06),
  chipActive: '#27AE60',
  border: blendGreen(0.08),
  text: '#0F172A',
  textMuted: '#64748B',
  bannerBg: blendGreen(0.1),
  bannerText: '#1B4332',
  vitalText: '#0F172A',
  vitalLabel: '#64748B',
} as const;
