import { ScrollView, StyleSheet, Text } from 'react-native';

import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function TrainingProgressStub() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.body}>
        Future: charts for hours completed, streaks, and outcomes tied to your global skills
        profile.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20 },
  body: { fontFamily: fonts.body, fontSize: 15, color: tokens.text, lineHeight: 22 },
});
