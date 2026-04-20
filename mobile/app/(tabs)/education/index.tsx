import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

const cards = [
  { href: '/education/pathways' as const, title: 'Pathways', subtitle: 'Pick a direction and explore roles' },
  { href: '/education/cost' as const, title: 'School cost projection', subtitle: 'Tuition, aid, and living estimates' },
  {
    href: '/education/applications' as const,
    title: 'College applications',
    subtitle: 'Checklists for every school on your list',
  },
];

export default function EducationHomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <View style={styles.hero}>
        <NegoshAvatar variant="education" size={72} />
        <Text style={styles.headline}>Education</Text>
        <Text style={styles.lede}>
          Plan pathways, costs, and applications with Negosh as your guide.
        </Text>
      </View>
      {cards.map((c) => (
        <Link key={c.href} href={c.href} asChild>
          <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <Text style={styles.cardTitle}>{c.title}</Text>
            <Text style={styles.cardSub}>{c.subtitle}</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, paddingBottom: 40, gap: 14 },
  hero: { marginBottom: 8, gap: 8 },
  headline: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: tokens.text,
  },
  lede: { fontFamily: fonts.body, fontSize: 16, color: tokens.textMuted, lineHeight: 22 },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  cardPressed: { opacity: 0.92 },
  cardTitle: { fontFamily: fonts.bodyBold, fontSize: 17, color: tokens.text },
  cardSub: { fontFamily: fonts.body, marginTop: 4, fontSize: 14, color: tokens.textMuted },
});
