import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function TrainingCoachStub() {
  return (
    <View style={styles.root}>
      <NegoshAvatar variant="friendly" size={88} />
      <Text style={styles.title}>Study coach</Text>
      <Text style={styles.body}>
        Open the assistant from the header while you are in Training — Negosh uses the continuing
        education persona.
      </Text>
      <Link href={{ pathname: '/assistant', params: { section: 'training' } }} asChild>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Open assistant</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.background,
    padding: 24,
    gap: 14,
    alignItems: 'center',
  },
  title: { fontFamily: fonts.display, fontSize: 24, color: tokens.text },
  body: { fontFamily: fonts.body, fontSize: 15, color: tokens.textMuted, textAlign: 'center', lineHeight: 22 },
  btn: {
    marginTop: 12,
    backgroundColor: tokens.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  btnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 16 },
});
