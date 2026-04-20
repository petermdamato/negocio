import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

/** Deterministic mock range from inputs — replace with comp API + disclosures. */
function mockRange(job: string, location: string, expected: number, user: number): { low: number; high: number } {
  const base = 70000 + (job.length % 9) * 3000 + (location.length % 7) * 2500;
  const gap = Math.max(0, expected - user) * 2000;
  const low = Math.round(base - 8000 - gap);
  const high = Math.round(base + 14000 - gap * 0.5);
  return { low, high };
}

export default function SalaryComparisonScreen() {
  const [job, setJob] = useState('Software Engineer');
  const [location, setLocation] = useState('Austin, TX');
  const [expectedLevel, setExpectedLevel] = useState('3');
  const [userLevel, setUserLevel] = useState('2');

  const range = useMemo(() => {
    const exp = parseInt(expectedLevel, 10) || 1;
    const usr = parseInt(userLevel, 10) || 1;
    return mockRange(job, location, exp, usr);
  }, [job, location, expectedLevel, userLevel]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} style={styles.root} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <NegoshAvatar variant="professional" size={56} />
          <Text style={styles.lede}>
            Enter the role you are pursuing, market, and skill levels (1–5). Output is a mock band
            for UI wiring only.
          </Text>
        </View>
        <Field label="Job title" value={job} onChangeText={setJob} />
        <Field label="Location" value={location} onChangeText={setLocation} />
        <Field
          label="Expected role skill level (1–5)"
          value={expectedLevel}
          onChangeText={setExpectedLevel}
          keyboardType="number-pad"
        />
        <Field
          label="Your self-assessed skill level (1–5)"
          value={userLevel}
          onChangeText={setUserLevel}
          keyboardType="number-pad"
        />

        <View style={styles.result}>
          <Text style={styles.resultLabel}>Illustrative range (USD)</Text>
          <Text style={styles.resultValue}>
            ${range.low.toLocaleString()} – ${range.high.toLocaleString()}
          </Text>
          <Text style={styles.disclaimer}>
            Not compensation advice. Connect a licensed data provider before shipping to stores.
          </Text>
        </View>

        <Pressable style={styles.btn} onPress={() => {}}>
          <Text style={styles.btnText}>Save snapshot (local, coming soon)</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: 'default' | 'number-pad';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, gap: 12, paddingBottom: 40 },
  hero: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 4 },
  lede: { flex: 1, fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, lineHeight: 18 },
  field: { gap: 6 },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, color: tokens.text },
  input: {
    fontFamily: fonts.body,
    borderWidth: 1,
    borderColor: tokens.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: tokens.surface,
    color: tokens.text,
  },
  result: {
    marginTop: 8,
    padding: 16,
    backgroundColor: tokens.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  resultLabel: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted },
  resultValue: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: tokens.primary,
    marginTop: 6,
  },
  disclaimer: { fontFamily: fonts.body, fontSize: 11, color: tokens.textMuted, marginTop: 10, lineHeight: 16 },
  btn: {
    backgroundColor: tokens.primaryDark,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 14 },
});
