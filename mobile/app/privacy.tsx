import { ScrollView, StyleSheet, Text } from 'react-native';

import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function PrivacyScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.h1}>Privacy policy (placeholder)</Text>
      <Text style={styles.p}>
        Negocio stores skills, certifications, experience, school checklists, and cost projections in
        an on-device SQLite database. The AI assistant in this build generates mocked responses and
        does not call a remote model yet.
      </Text>
      <Text style={styles.p}>
        When you enable cloud AI or LinkedIn OAuth, this screen must list processors, retention,
        regional rights (GDPR/CCPA), and how to request deletion. Apple and Google reviewers expect
        a live URL for production.
      </Text>
      <Text style={styles.p}>
        SecureStore is used only for demonstration tokens (e.g. simulated LinkedIn status) and
        should be replaced with server-issued session handling before launch.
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
