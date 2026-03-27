export const Colors = {
  primary: '#4A90D9',       // 落ち着いたブルー
  primaryLight: '#7BB3E8',
  primaryDark: '#2E6DB4',
  secondary: '#F5A623',     // 温かみのあるオレンジ
  secondaryLight: '#FFD18C',
  accent: '#7ED321',        // フレッシュなグリーン
  accentSoft: '#B8E986',
  warning: '#F5A623',
  danger: '#D0021B',
  dangerLight: '#FFE0E3',

  // Plan colors
  planA: '#4A90D9',
  planB: '#F5A623',
  planC: '#D0021B',

  // Neutrals
  background: '#F8F9FD',
  surface: '#FFFFFF',
  surfaceSecondary: '#F0F2F8',
  text: '#2C3E50',
  textSecondary: '#7F8C9B',
  textLight: '#B0BEC5',
  border: '#E8ECF2',
  borderLight: '#F0F2F8',

  // Condition
  conditionGreat: '#7ED321',
  conditionGood: '#4A90D9',
  conditionFair: '#F5A623',
  conditionLow: '#D0021B',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 28,
  title: 34,
} as const;
