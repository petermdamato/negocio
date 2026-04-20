import * as Haptics from 'expo-haptics';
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
import {
  applyNegotiationPreset,
  parseOptionalSalaryString,
  parseSalaryString,
  suggestAsk,
} from '@negocio/product-logic';

export default function NegotiateScreen() {
  const [floor, setFloor] = useState('85000');
  const [ask, setAsk] = useState('102000');
  const [counter, setCounter] = useState('95000');
  const [emailSnippet, setEmailSnippet] = useState('');

  const floorN = parseSalaryString(floor);
  const askN = parseSalaryString(ask);
  const counterN = useMemo(() => parseOptionalSalaryString(counter), [counter]);

  const tip = useMemo(() => suggestAsk(floorN, askN, counterN), [floorN, askN, counterN]);

  const onHaptic = () => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} style={styles.root} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <NegoshAvatar variant="professional" size={56} />
          <Text style={styles.lede}>
            Large inputs for live use. Paste an email snippet for your notes (parsing comes later).
          </Text>
        </View>

        <BigField label="Walk-away floor ($/yr)" value={floor} onChangeText={setFloor} />
        <BigField label="Your current ask ($/yr)" value={ask} onChangeText={setAsk} />
        <BigField label="Their latest number (optional)" value={counter} onChangeText={setCounter} />

        <Text style={styles.label}>Email / thread snippet (optional)</Text>
        <TextInput
          value={emailSnippet}
          onChangeText={setEmailSnippet}
          placeholder="Paste text for your own reference…"
          multiline
          style={styles.area}
        />

        <View style={styles.presets}>
          {(
            [
              ['+2k bump', 'bump_2k'],
              ['+5k bump', 'bump_5k'],
              ['Match + bonus ask', 'match_bonus'],
            ] as const
          ).map(([label, preset]) => (
            <Pressable
              key={label}
              onPress={() => {
                onHaptic();
                setAsk(String(applyNegotiationPreset(askN, counterN, preset)));
              }}
              style={styles.preset}>
              <Text style={styles.presetText}>{label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.coach}>
          <Text style={styles.coachLabel}>Live readout</Text>
          <Text style={styles.coachBody}>{tip}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function BigField({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        style={styles.bigInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, paddingBottom: 48, gap: 14 },
  hero: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  lede: { flex: 1, fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, lineHeight: 18 },
  field: { gap: 8 },
  fieldLabel: { fontFamily: fonts.bodyBold, fontSize: 15, color: tokens.text },
  bigInput: {
    fontFamily: fonts.bodyBold,
    fontSize: 28,
    borderWidth: 2,
    borderColor: tokens.primary,
    borderRadius: 14,
    padding: 16,
    backgroundColor: tokens.surface,
    color: tokens.text,
  },
  label: { fontFamily: fonts.bodyBold, fontSize: 14, color: tokens.text },
  area: {
    minHeight: 100,
    fontFamily: fonts.body,
    fontSize: 15,
    borderWidth: 1,
    borderColor: tokens.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: tokens.surface,
    color: tokens.text,
    textAlignVertical: 'top',
  },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  preset: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  presetText: { fontFamily: fonts.bodyBold, fontSize: 14, color: tokens.primary },
  coach: {
    marginTop: 8,
    padding: 16,
    backgroundColor: '#0D1F24',
    borderRadius: 14,
  },
  coachLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: tokens.accentMascotTeal },
  coachBody: { fontFamily: fonts.body, fontSize: 16, color: '#F5FDFF', marginTop: 8, lineHeight: 24 },
});
