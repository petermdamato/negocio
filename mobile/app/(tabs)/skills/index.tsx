import { Link } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { useAppData } from '@/contexts/AppDataContext';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function SkillsHubScreen() {
  const {
    skills,
    addSkill,
    deleteSkill,
    certifications,
    addCertification,
    deleteCertification,
    experiences,
    addExperience,
    deleteExperience,
  } = useAppData();

  const [skillInput, setSkillInput] = useState('');
  const [certName, setCertName] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [expTitle, setExpTitle] = useState('');
  const [expCompany, setExpCompany] = useState('');

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scroll}>
      <View style={styles.hero}>
        <NegoshAvatar variant="friendly" size={64} />
        <Text style={styles.headline}>Skills & experience</Text>
        <Text style={styles.lede}>
          Shared profile for Education pathways and Job Seeking tools. Everything below is stored
          locally in SQLite.
        </Text>
      </View>

      <Link href="/skills/linkedin" asChild>
        <Pressable style={styles.secondary}>
          <Text style={styles.secondaryText}>LinkedIn import (OAuth placeholder)</Text>
        </Pressable>
      </Link>

      <Text style={styles.section}>Skills</Text>
      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a skill"
          value={skillInput}
          onChangeText={setSkillInput}
          onSubmitEditing={() => {
            addSkill(skillInput);
            setSkillInput('');
          }}
        />
        <Pressable
          style={styles.primaryBtn}
          onPress={() => {
            addSkill(skillInput);
            setSkillInput('');
          }}>
          <Text style={styles.primaryBtnText}>Add</Text>
        </Pressable>
      </View>
      {skills.map((s) => (
        <Pressable
          key={s.id}
          onLongPress={() =>
            Alert.alert('Remove skill?', s.name, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Remove', style: 'destructive', onPress: () => deleteSkill(s.id) },
            ])
          }
          style={styles.chip}>
          <Text style={styles.chipText}>{s.name}</Text>
          <Text style={styles.chipHint}>Long-press to delete</Text>
        </Pressable>
      ))}

      <Text style={styles.section}>Certifications</Text>
      <TextInput
        style={styles.input}
        placeholder="Certification name"
        value={certName}
        onChangeText={setCertName}
      />
      <TextInput
        style={styles.input}
        placeholder="Issuer (optional)"
        value={certIssuer}
        onChangeText={setCertIssuer}
      />
      <Pressable
        style={styles.primaryBtn}
        onPress={() => {
          addCertification(certName, certIssuer);
          setCertName('');
          setCertIssuer('');
        }}>
        <Text style={styles.primaryBtnText}>Add certification</Text>
      </Pressable>
      {certifications.map((c) => (
        <Pressable
          key={c.id}
          onLongPress={() =>
            Alert.alert('Remove certification?', c.name, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Remove', style: 'destructive', onPress: () => deleteCertification(c.id) },
            ])
          }
          style={styles.listItem}>
          <Text style={styles.listTitle}>{c.name}</Text>
          {c.issuer ? <Text style={styles.listSub}>{c.issuer}</Text> : null}
        </Pressable>
      ))}

      <Text style={styles.section}>Professional experience</Text>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={expTitle}
        onChangeText={setExpTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Company"
        value={expCompany}
        onChangeText={setExpCompany}
      />
      <Pressable
        style={styles.primaryBtn}
        onPress={() => {
          if (!expTitle.trim() || !expCompany.trim()) return;
          addExperience({
            title: expTitle.trim(),
            company: expCompany.trim(),
            start_year: null,
            end_year: null,
            notes: null,
          });
          setExpTitle('');
          setExpCompany('');
        }}>
        <Text style={styles.primaryBtnText}>Add experience</Text>
      </Pressable>
      {experiences.map((e) => (
        <Pressable
          key={e.id}
          onLongPress={() =>
            Alert.alert('Remove experience?', `${e.title} @ ${e.company}`, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Remove', style: 'destructive', onPress: () => deleteExperience(e.id) },
            ])
          }
          style={styles.listItem}>
          <Text style={styles.listTitle}>
            {e.title} · {e.company}
          </Text>
        </Pressable>
      ))}

      <View style={styles.footer}>
        <Link href="/privacy" asChild>
          <Pressable>
            <Text style={styles.footerLink}>Privacy policy</Text>
          </Pressable>
        </Link>
        <Text style={styles.dot}> · </Text>
        <Link href="/terms" asChild>
          <Pressable>
            <Text style={styles.footerLink}>Terms of use</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, paddingBottom: 48, gap: 10 },
  hero: { gap: 8, marginBottom: 4 },
  headline: { fontFamily: fonts.display, fontSize: 24, color: tokens.text },
  lede: { fontFamily: fonts.body, fontSize: 14, color: tokens.textMuted, lineHeight: 20 },
  secondary: {
    borderWidth: 1,
    borderColor: tokens.primary,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  secondaryText: { fontFamily: fonts.bodyBold, color: tokens.primary, fontSize: 15 },
  section: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: tokens.primary,
    marginTop: 12,
  },
  addRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    borderWidth: 1,
    borderColor: tokens.border,
    borderRadius: 10,
    padding: 12,
    backgroundColor: tokens.surface,
    color: tokens.text,
    marginBottom: 4,
  },
  primaryBtn: {
    backgroundColor: tokens.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryBtnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 15 },
  chip: {
    backgroundColor: tokens.surface,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.border,
    marginBottom: 6,
  },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 15, color: tokens.text },
  chipHint: { fontFamily: fonts.body, fontSize: 11, color: tokens.textMuted, marginTop: 4 },
  listItem: {
    backgroundColor: tokens.surface,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.border,
    marginBottom: 6,
  },
  listTitle: { fontFamily: fonts.body, fontSize: 15, color: tokens.text },
  listSub: { fontFamily: fonts.body, fontSize: 13, color: tokens.textMuted, marginTop: 4 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' },
  footerLink: { fontFamily: fonts.body, fontSize: 14, color: tokens.primary },
  dot: { fontFamily: fonts.body, color: tokens.textMuted },
});
