export const Colors = {
  background: '#0A0A0F',
  surface: '#13131A',
  surfaceElevated: '#1C1C26',
  border: '#2A2A3A',
  borderLight: '#3A3A4A',

  primary: '#6C63FF',
  primaryDark: '#4F46E5',
  primaryLight: '#8B85FF',
  accent: '#FF6B6B',
  accentGold: '#FFD700',
  success: '#4CAF50',

  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textMuted: '#666680',
  textInverse: '#0A0A0F',

  // Platform brand colors
  instagram: '#E1306C',
  instagramGradientStart: '#F77737',
  instagramGradientEnd: '#C13584',
  tiktok: '#010101',
  tiktokAccent: '#69C9D0',
  facebook: '#1877F2',
  snapchat: '#FFFC00',
  snapchatDark: '#FFFC00',

  // Gradient sets
  gradientHero: ['#6C63FF', '#FF6B6B'],
  gradientCard: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.85)'],
  gradientPremium: ['#FFD700', '#FF8C00'],
  gradientCTA: ['#6C63FF', '#4F46E5'],

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  overlay: 'rgba(0,0,0,0.6)',
  overlayLight: 'rgba(0,0,0,0.3)',
};

export type ColorKey = keyof typeof Colors;
