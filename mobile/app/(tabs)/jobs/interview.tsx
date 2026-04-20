import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Link } from 'expo-router';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

const topics = [
  'Tell me about yourself (2 min)',
  'Behavioral STAR stories',
  'Role-specific technical deep dive',
  'Salary discussion framing',
  'Questions to ask the team',
];

export default function InterviewPrepScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <View style={styles.row}>
        <NegoshAvatar variant="professional" size={64} />
        <Text style={styles.intro}>
          Pick a focus area, then open the assistant for mock Q&A. Timers and recording can ship
          later.
        </Text>
      </View>
      {topics.map((t) => (
        <View key={t} style={styles.topic}>
          <Text style={styles.topicText}>{t}</Text>
        </View>
      ))}
      <Link href={{ pathname: '/assistant', params: { section: 'jobs' } }} asChild>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Ask Negosh (interview mode)</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, gap: 12, paddingBottom: 40 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 8 },
  intro: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: tokens.textMuted, lineHeight: 20 },
  topic: {
    backgroundColor: tokens.surface,
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  topicText: { fontFamily: fonts.body, fontSize: 15, color: tokens.text },
  btn: {
    marginTop: 8,
    backgroundColor: tokens.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 16 },
});
