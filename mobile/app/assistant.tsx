import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import NegoshAvatar from '@/components/NegoshAvatar';
import { systemPromptForSection } from '@/lib/assistantPrompts';
import { mascotVariantForSection, parseSectionParam, type AppSection } from '@/lib/negoshPersona';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

type Msg = { id: string; role: 'user' | 'assistant'; text: string };

function mockReply(section: AppSection, userText: string): string {
  const t = userText.trim().toLowerCase();
  if (!t) return 'Tell me what you are trying to decide, and I will outline the next steps.';
  if (section === 'jobs') {
    return `For job-seeking: break "${userText.slice(0, 80)}" into (1) proof points with metrics, (2) risks to acknowledge, (3) one clarifying question for the employer.`;
  }
  if (section === 'training') {
    return `Training angle: turn "${userText.slice(0, 80)}" into a 30-minute study block plus one retrieval quiz.`;
  }
  if (section === 'skills') {
    return `Skills hub: group "${userText.slice(0, 80)}" into (1) headline strengths, (2) proof artifacts, (3) one certification to add next.`;
  }
  return `Education angle: summarize "${userText.slice(0, 80)}" into options, tradeoffs, and what data you still need (costs, deadlines, or skills gap).`;
}

export default function AssistantModal() {
  const params = useLocalSearchParams<{ section?: string }>();
  const section = parseSectionParam(params.section);
  const variant = mascotVariantForSection(section);
  const systemPrompt = systemPromptForSection(section);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi — I am Negosh. Ask anything about this section. Responses are mocked locally for now.',
    },
  ]);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const streamTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearStream = useCallback(() => {
    if (streamTimer.current) {
      clearInterval(streamTimer.current);
      streamTimer.current = null;
    }
  }, []);

  useEffect(() => () => clearStream(), [clearStream]);

  const appendStreamed = useCallback(
    (id: string, full: string) => {
      clearStream();
      let i = 0;
      setStreamingId(id);
      streamTimer.current = setInterval(() => {
        i += 4;
        const chunk = full.slice(0, i);
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, text: chunk } : m)));
        if (i >= full.length) {
          clearStream();
          setStreamingId(null);
        }
      }, 35);
    },
    [clearStream],
  );

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const reply = mockReply(section, trimmed);
    const asstId = `a-${Date.now()}`;
    setInput('');
    setMessages((prev) => [...prev, userMsg, { id: asstId, role: 'assistant', text: '' }]);
    appendStreamed(asstId, reply);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View style={styles.headerTitle}>
              <NegoshAvatar variant={variant} size={36} />
              <Text style={styles.headerText}>Negosh</Text>
            </View>
          ),
        }}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={72}>
        <View style={styles.systemBox}>
          <Text style={styles.systemLabel}>System prompt (skeleton)</Text>
          <Text style={styles.systemBody}>{systemPrompt}</Text>
        </View>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                item.role === 'user' ? styles.bubbleUser : styles.bubbleAsst,
              ]}>
              <Text
                style={[
                  styles.bubbleText,
                  item.role === 'user' && styles.bubbleTextUser,
                ]}>
                {item.text ||
                  (item.role === 'assistant' && streamingId === item.id ? '…' : '')}
              </Text>
            </View>
          )}
        />
        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="Message Negosh…"
            placeholderTextColor={tokens.textMuted}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={send}
            multiline
          />
          <Pressable onPress={send} style={styles.send}>
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: tokens.background },
  headerTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerText: { fontFamily: fonts.display, fontSize: 18, color: tokens.text },
  systemBox: {
    marginHorizontal: 12,
    marginTop: 8,
    padding: 10,
    borderRadius: 10,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  systemLabel: { fontFamily: fonts.bodyBold, fontSize: 11, color: tokens.textMuted },
  systemBody: { fontFamily: fonts.body, fontSize: 11, color: tokens.textMuted, marginTop: 4, lineHeight: 16 },
  list: { padding: 12, paddingBottom: 24, gap: 10 },
  bubble: { maxWidth: '92%', padding: 12, borderRadius: 14 },
  bubbleUser: { alignSelf: 'flex-end', backgroundColor: tokens.primary },
  bubbleAsst: { alignSelf: 'flex-start', backgroundColor: tokens.surface, borderWidth: 1, borderColor: tokens.border },
  bubbleText: { fontFamily: fonts.body, fontSize: 15, color: tokens.text },
  bubbleTextUser: { color: '#fff' },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: tokens.border,
    backgroundColor: tokens.surface,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 16,
    maxHeight: 120,
    minHeight: 44,
    color: tokens.text,
  },
  send: { backgroundColor: tokens.primary, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10 },
  sendText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 15 },
});
