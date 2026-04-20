import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

const cards = [
  { href: '/jobs/interview' as const, title: 'Interview preparation', sub: 'Coaching topics and AI practice' },
  { href: '/jobs/salary' as const, title: 'Salary comparison', sub: 'Role, location, and level → mock range' },
  { href: '/jobs/negotiate' as const, title: 'Live negotiation', sub: 'Fast math during a call or email thread' },
];

export default function JobsHomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <View style={styles.hero}>
        <NegoshAvatar variant="professional" size={80} />
        <Text style={styles.headline}>Job seeking</Text>
        <Text style={styles.lede}>
          Slick Negosh covers interviews, comp, and negotiation. Data here is illustrative until APIs
          connect.
        </Text>
      </View>
      {cards.map((c) => (
        <Link key={c.href} href={c.href} asChild>
          <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <Text style={styles.cardTitle}>{c.title}</Text>
            <Text style={styles.cardSub}>{c.sub}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, gap: 14, paddingBottom: 40 },
  hero: { gap: 10, marginBottom: 4, alignItems: 'flex-start' },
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
