import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from 'react-native';

import { useAppData } from '@/contexts/AppDataContext';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';
import { computeCostSummary, costProjectionFromFormStrings } from '@negocio/product-logic';

export default function CostProjectionScreen() {
  const { getCostProjection, saveCostProjection } = useAppData();
  const [tuition, setTuition] = useState('');
  const [aid, setAid] = useState('');
  const [living, setLiving] = useState('');
  const [years, setYears] = useState('4');

  useFocusEffect(
    useCallback(() => {
      const c = getCostProjection();
      if (c) {
        setTuition(String(c.tuitionPerYear));
        setAid(String(c.aidPerYear));
        setLiving(String(c.livingPerYear));
        setYears(String(c.years));
      }
    }, [getCostProjection]),
  );

  const draft = costProjectionFromFormStrings({ tuition, aid, living, years });
  const { netPerYear, totalEstimate } = computeCostSummary(draft);

  const persist = () => {
    saveCostProjection(costProjectionFromFormStrings({ tuition, aid, living, years }));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} style={styles.root} keyboardShouldPersistTaps="handled">
        <Text style={styles.lede}>
          Rough net cost of attendance per year, multiplied by program length. Stored on-device
          only.
        </Text>
        <Field label="Tuition / year ($)" value={tuition} onChangeText={setTuition} keyboardType="decimal-pad" />
        <Field label="Aid & scholarships / year ($)" value={aid} onChangeText={setAid} keyboardType="decimal-pad" />
        <Field label="Living & other / year ($)" value={living} onChangeText={setLiving} keyboardType="decimal-pad" />
        <Field label="Years in program" value={years} onChangeText={setYears} keyboardType="number-pad" />

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Estimated total (mock)</Text>
          <Text style={styles.summaryValue}>${Math.round(totalEstimate).toLocaleString()}</Text>
          <Text style={styles.summarySub}>
            Net per year: ${Math.round(netPerYear).toLocaleString()} × {draft.years} years
          </Text>
        </View>

        <Pressable onPress={persist} style={styles.btn}>
          <Text style={styles.btnText}>Save projection</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType: 'decimal-pad' | 'number-pad';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder="0"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, paddingBottom: 40, gap: 14 },
  lede: { fontFamily: fonts.body, fontSize: 14, color: tokens.textMuted, marginBottom: 4 },
  field: { gap: 6 },
  fieldLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: tokens.text },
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
  summary: {
    marginTop: 8,
    padding: 16,
    backgroundColor: tokens.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  summaryLabel: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted },
  summaryValue: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: tokens.primary,
    marginTop: 4,
  },
  summarySub: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, marginTop: 6 },
  btn: {
    backgroundColor: tokens.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 16 },
});
