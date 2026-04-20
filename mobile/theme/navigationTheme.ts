import { DarkTheme, DefaultTheme, Theme } from '@react-navigation/native';

import { tokens } from '@/theme/tokens';

function baseNavTheme(mode: 'light' | 'dark'): Theme {
  const base = mode === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: tokens.primary,
      background: mode === 'dark' ? '#0D1112' : tokens.background,
      card: mode === 'dark' ? '#161C1E' : tokens.surface,
      text: mode === 'dark' ? '#F2F6F7' : tokens.text,
      border: mode === 'dark' ? '#2A3438' : tokens.border,
      notification: tokens.accentMascotTeal,
    },
  };
}

export const NegocioNavigationLight = baseNavTheme('light');
export const NegocioNavigationDark = baseNavTheme('dark');
