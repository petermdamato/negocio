import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAppData } from '@/contexts/AppDataContext';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function PathwaysListScreen() {
  const { pathways } = useAppData();

  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.intro}>
        Choose a pathway to see how your profile lines up with sample roles (mock data in this
        build).
      </Text>
      {pathways.map((p) => (
        <Link key={p.id} href={`/education/pathway/${p.id}`} asChild>
          <Pressable style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
            <Text style={styles.name}>{p.name}</Text>
            {p.description ? <Text style={styles.desc}>{p.description}</Text> : null}
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, gap: 12, paddingBottom: 32 },
  intro: { fontFamily: fonts.body, fontSize: 14, color: tokens.textMuted, marginBottom: 4 },
  row: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  rowPressed: { opacity: 0.9 },
  name: { fontFamily: fonts.bodyBold, fontSize: 17, color: tokens.text },
  desc: { fontFamily: fonts.body, marginTop: 6, fontSize: 14, color: tokens.textMuted },
});
