import { tokens } from '@/theme/tokens';

const tintColorLight = tokens.primary;
const tintColorDark = tokens.accentMascotTeal;

export default {
  light: {
    text: tokens.text,
    background: tokens.background,
    tint: tintColorLight,
    tabIconDefault: '#9AADB2',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#F2F6F7',
    background: '#0D1112',
    tint: tintColorDark,
    tabIconDefault: '#6B7A7E',
    tabIconSelected: tintColorDark,
  },
};
