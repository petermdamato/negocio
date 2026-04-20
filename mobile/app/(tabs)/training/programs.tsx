import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function TrainingProgramsStub() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.body}>
        Future: link CEU providers, vendor academies, and local trade programs. Data will sync once
        Negocio accounts ship.
      </Text>
      <View style={styles.pill}>
        <Text style={styles.pillText}>Stub · no network calls</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, gap: 12 },
  body: { fontFamily: fonts.body, fontSize: 15, color: tokens.text, lineHeight: 22 },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 12, color: tokens.text },
});
