export const COLORS = {
  primary: '#FF6B35',
  background: '#1A1A1A',
  surface: '#2A2A2A',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  error: '#C0152F',
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',
  border: '#3A3A3A',
  disabled: '#555555',
  // Framework colors
  essentialism: '#FF6B35',
  gtd: '#4CAF50',
  para: '#2196F3',
  deepWork: '#9C27B0',
  atomicHabits: '#FF9800',
} as const;

export type ColorKey = keyof typeof COLORS;
