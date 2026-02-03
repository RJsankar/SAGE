import { MD3DarkTheme } from 'react-native-paper';
import { COLORS } from '@/constants/colors';

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.text,
    onSurface: COLORS.text,
    onBackground: COLORS.text,
    surfaceVariant: COLORS.surface,
    onSurfaceVariant: COLORS.textSecondary,
  },
};
