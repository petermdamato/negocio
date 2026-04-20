import { ScrollView, StyleSheet, Text } from 'react-native';

import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function TermsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.h1}>Terms of use (placeholder)</Text>
      <Text style={styles.p}>
        This preview build is provided as-is for development. Salary figures, job fit scores, and
        negotiation suggestions are illustrative only and not legal, tax, or financial advice.
      </Text>
      <Text style={styles.p}>
        Replace this copy with counsel-reviewed terms before submitting to the App Store or Google
        Play, including limitation of liability, subscription rules if applicable, and dispute
        resolution.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, paddingBottom: 40, gap: 14 },
  h1: { fontFamily: fonts.display, fontSize: 24, color: tokens.text },
  p: { fontFamily: fonts.body, fontSize: 15, color: tokens.textMuted, lineHeight: 22 },
});
