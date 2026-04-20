import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';

import { useAppData } from '@/contexts/AppDataContext';
import {
  enrichJobs,
  filterBySkillsDistance,
  sortEnrichedJobs,
} from '@/lib/mockJobs';
import type { JobFitSort } from '@/types/domain';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function JobFitScreen() {
  const { skills } = useAppData();
  const names = useMemo(() => skills.map((s) => s.name), [skills]);
  const [maxAway, setMaxAway] = useState<1 | 2 | 3>(3);
  const [sort, setSort] = useState<JobFitSort>('fit');

  const rows = useMemo(() => {
    const enriched = enrichJobs(names);
    const filtered = filterBySkillsDistance(enriched, maxAway);
    return sortEnrichedJobs(filtered, sort);
  }, [names, maxAway, sort]);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scroll}>
      <Text style={styles.lede}>
        Mock index: overlap with your saved skills drives “fit.” Distance is a placeholder (1–3
        steps) until a real graph model ships.
      </Text>

      <Text style={styles.label}>Show jobs up to this many skill/cert steps away</Text>
      <View style={styles.row}>
        {([1, 2, 3] as const).map((n) => (
          <Pressable
            key={n}
            onPress={() => setMaxAway(n)}
            style={[styles.chip, maxAway === n && styles.chipOn]}>
            <Text style={[styles.chipText, maxAway === n && styles.chipTextOn]}>{n}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Sort by</Text>
      <View style={styles.row}>
        {(
          [
            ['fit', 'Fit'],
            ['demand', 'Demand'],
            ['wage', 'Wage'],
          ] as const
        ).map(([key, label]) => (
          <Pressable
            key={key}
            onPress={() => setSort(key)}
            style={[styles.chip, sort === key && styles.chipOn]}>
            <Text style={[styles.chipText, sort === key && styles.chipTextOn]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {rows.map((job) => (
        <View key={job.id} style={styles.card}>
          <Text style={styles.jobTitle}>{job.title}</Text>
          <Text style={styles.meta}>
            Fit {job.fit}% · Median wage ${job.wageMedian.toLocaleString()} · Demand {job.demandIndex}
            · Steps away (mock): {job.certsAway}
          </Text>
          <Text style={styles.skills}>Skills: {job.skillsRequired.join(', ')}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, paddingBottom: 40, gap: 12 },
  lede: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, marginBottom: 8 },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, color: tokens.text },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  chipOn: { backgroundColor: tokens.primary, borderColor: tokens.primary },
  chipText: { fontFamily: fonts.body, color: tokens.text },
  chipTextOn: { color: '#fff' },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  jobTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: tokens.text },
  meta: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, marginTop: 6 },
  skills: { fontFamily: fonts.body, fontSize: 12, color: tokens.text, marginTop: 8 },
});
