import { Image, StyleSheet, View } from 'react-native';

import type { MascotVariant } from '@/lib/negoshPersona';

const friendly = require('@/assets/images/mascot_.png');
const professional = require('@/assets/images/mascot.png');
const education = require('@/assets/images/mascot_glasses.png');

type Props = {
  variant: MascotVariant;
  size?: number;
};

export default function NegoshAvatar({ variant, size = 96 }: Props) {
  const source =
    variant === 'professional' ? professional : variant === 'education' ? education : friendly;
  const a11y =
    variant === 'professional'
      ? 'Negosh, professional career assistant'
      : variant === 'education'
        ? 'Negosh, education assistant with glasses'
        : 'Negosh, friendly assistant';
  return (
    <View style={[styles.wrap, { width: size, height: size }]} accessibilityRole="image">
      <Image
        source={source}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessibilityLabel={a11y}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
