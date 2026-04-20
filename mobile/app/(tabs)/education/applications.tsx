import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAppData } from '@/contexts/AppDataContext';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function ApplicationsScreen() {
  const { schools, addSchool, deleteSchool, tasksForSchool, toggleTask } = useAppData();
  const [name, setName] = useState('');
  const [openId, setOpenId] = useState<number | null>(schools[0]?.id ?? null);

  const ordered = useMemo(() => [...schools].sort((a, b) => a.name.localeCompare(b.name)), [schools]);

  const submit = () => {
    if (!name.trim()) return;
    addSchool(name.trim());
    setName('');
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scroll}>
      <Text style={styles.lede}>
        One checklist per school. Defaults seed when you add a school; all data stays on your
        device.
      </Text>
      <View style={styles.addRow}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="School name"
          style={styles.input}
          onSubmitEditing={submit}
        />
        <Pressable onPress={submit} style={styles.addBtn}>
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>
      </View>

      {ordered.map((s) => {
        const tasks = tasksForSchool(s.id);
        const expanded = openId === s.id;
        return (
          <View key={s.id} style={styles.schoolCard}>
            <Pressable onPress={() => setOpenId(expanded ? null : s.id)} style={styles.schoolHeader}>
              <Text style={styles.schoolName}>{s.name}</Text>
              <Text style={styles.chev}>{expanded ? '▼' : '▶'}</Text>
            </Pressable>
            <Pressable
              onPress={() =>
                Alert.alert('Remove school?', `Remove ${s.name} and its tasks?`, [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Remove', style: 'destructive', onPress: () => deleteSchool(s.id) },
                ])
              }>
              <Text style={styles.remove}>Remove school</Text>
            </Pressable>
            {expanded
              ? tasks.map((t) => (
                  <Pressable
                    key={t.id}
                    onPress={() => toggleTask(t.id, !t.done)}
                    style={styles.taskRow}>
                    <Text style={styles.check}>{t.done ? '☑' : '☐'}</Text>
                    <Text style={[styles.taskTitle, t.done === 1 && styles.taskDone]}>{t.title}</Text>
                  </Pressable>
                ))
              : null}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 16, paddingBottom: 40, gap: 12 },
  lede: { fontFamily: fonts.body, fontSize: 14, color: tokens.textMuted },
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
  },
  addBtn: {
    backgroundColor: tokens.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  addBtnText: { fontFamily: fonts.bodyBold, color: '#fff' },
  schoolCard: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.border,
    padding: 12,
    gap: 8,
  },
  schoolHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  schoolName: { fontFamily: fonts.bodyBold, fontSize: 17, color: tokens.text, flex: 1 },
  chev: { fontFamily: fonts.body, color: tokens.textMuted, fontSize: 14 },
  remove: { fontFamily: fonts.body, fontSize: 13, color: tokens.danger },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  check: { fontSize: 18, color: tokens.primary },
  taskTitle: { fontFamily: fonts.body, fontSize: 15, color: tokens.text, flex: 1 },
  taskDone: { textDecorationLine: 'line-through', color: tokens.textMuted },
});
