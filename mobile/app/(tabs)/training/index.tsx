import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

const links = [
  { href: '/training/programs' as const, title: 'Programs & courses', sub: 'Stub catalog for certs and micro-credentials' },
  { href: '/training/progress' as const, title: 'Progress', sub: 'Hours and completion tracking (coming soon)' },
  { href: '/training/coach' as const, title: 'AI study coach', sub: 'Casual Negosh helps you plan sessions' },
];

export default function TrainingHomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <View style={styles.hero}>
        <NegoshAvatar variant="friendly" size={72} />
        <Text style={styles.headline}>Continuing training</Text>
        <Text style={styles.lede}>
          Keep skills fresh between career moves. This section is a placeholder shell for deeper
          learning features.
        </Text>
      </View>
      {links.map((l) => (
        <Link key={l.href} href={l.href} asChild>
          <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <Text style={styles.cardTitle}>{l.title}</Text>
            <Text style={styles.cardSub}>{l.sub}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, gap: 14, paddingBottom: 40 },
  hero: { gap: 8, marginBottom: 4 },
  headline: { fontFamily: fonts.display, fontSize: 26, color: tokens.text },
  lede: { fontFamily: fonts.body, fontSize: 15, color: tokens.textMuted, lineHeight: 22 },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  pressed: { opacity: 0.9 },
  cardTitle: { fontFamily: fonts.bodyBold, fontSize: 17, color: tokens.text },
  cardSub: { fontFamily: fonts.body, marginTop: 4, fontSize: 14, color: tokens.textMuted },
});
