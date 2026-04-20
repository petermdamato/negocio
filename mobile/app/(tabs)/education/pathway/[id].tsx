import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAppData } from '@/contexts/AppDataContext';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function PathwayDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pathways, skills, certifications, experiences } = useAppData();
  const pathway = pathways.find((p) => String(p.id) === String(id));

  if (!pathway) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Pathway not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.title}>{pathway.name}</Text>
      {pathway.description ? <Text style={styles.desc}>{pathway.description}</Text> : null}

      <Text style={styles.sectionLabel}>Your profile</Text>
      <Text style={styles.body}>
        Skills ({skills.length}): {skills.map((s) => s.name).join(', ') || '—'}
      </Text>
      <Text style={styles.body}>
        Certifications ({certifications.length}):{' '}
        {certifications.map((c) => c.name).join(', ') || '—'}
      </Text>
      <Text style={styles.body}>
        Experience ({experiences.length}):{' '}
        {experiences.map((e) => `${e.title} @ ${e.company}`).join(' · ') || '—'}
      </Text>

      <Link href="/skills" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.linkText}>Edit in Skills hub</Text>
        </Pressable>
      </Link>

      <Link href="/education/job-fit" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.cta}>View skills → jobs index →</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, gap: 10, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: tokens.background },
  muted: { fontFamily: fonts.body, color: tokens.textMuted },
  title: { fontFamily: fonts.display, fontSize: 24, color: tokens.text },
  desc: { fontFamily: fonts.body, fontSize: 15, color: tokens.textMuted, lineHeight: 22 },
  sectionLabel: {
    fontFamily: fonts.bodyBold,
    marginTop: 16,
    fontSize: 15,
    color: tokens.primary,
  },
  body: { fontFamily: fonts.body, fontSize: 14, color: tokens.text, lineHeight: 20 },
  link: { marginTop: 8 },
  linkText: { fontFamily: fonts.bodyBold, color: tokens.primary, fontSize: 15 },
  cta: {
    fontFamily: fonts.bodyBold,
    marginTop: 20,
    fontSize: 16,
    color: tokens.primaryDark,
  },
});
