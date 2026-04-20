import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

const LINKEDIN_KEY = 'linkedin_connection_status';

export default function LinkedInImportScreen() {
  const [status, setStatus] = useState<string>('unknown');

  const refresh = useCallback(async () => {
    const v = await SecureStore.getItemAsync(LINKEDIN_KEY);
    setStatus(v ?? 'not_connected');
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const simulateOAuth = async () => {
    await SecureStore.setItemAsync(LINKEDIN_KEY, 'connected_dev_mock');
    await refresh();
  };

  const clear = async () => {
    try {
      await SecureStore.deleteItemAsync(LINKEDIN_KEY);
    } catch {
      /* key may not exist */
    }
    await refresh();
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.root}>
      <Text style={styles.title}>LinkedIn import</Text>
      <Text style={styles.body}>
        LinkedIn member data requires OAuth 2.0 with a confidential client. A production build needs
        your backend to exchange codes and map profile skills into Negocio — never ship long-lived
        member tokens inside the app binary.
      </Text>

      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>SecureStore status</Text>
        <Text style={styles.statusValue}>{status}</Text>
      </View>

      <Pressable style={styles.btn} onPress={simulateOAuth}>
        <Text style={styles.btnText}>Simulate successful OAuth (dev)</Text>
      </Pressable>
      <Pressable style={styles.ghost} onPress={clear}>
        <Text style={styles.ghostText}>Clear stored status</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          WebBrowser.openBrowserAsync('https://learn.microsoft.com/en-us/linkedin/shared/authentication/authentication')
        }>
        <Text style={styles.link}>Read LinkedIn OAuth overview (browser)</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.background },
  scroll: { padding: 20, gap: 14, paddingBottom: 40 },
  title: { fontFamily: fonts.display, fontSize: 24, color: tokens.text },
  body: { fontFamily: fonts.body, fontSize: 15, color: tokens.textMuted, lineHeight: 22 },
  statusBox: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: tokens.surface,
    borderWidth: 1,
    borderColor: tokens.border,
  },
  statusLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: tokens.textMuted },
  statusValue: { fontFamily: fonts.body, fontSize: 16, color: tokens.text, marginTop: 6 },
  btn: {
    backgroundColor: tokens.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: { fontFamily: fonts.bodyBold, color: '#fff', fontSize: 16 },
  ghost: { paddingVertical: 10, alignItems: 'center' },
  ghostText: { fontFamily: fonts.body, color: tokens.danger, fontSize: 15 },
  link: { fontFamily: fonts.bodyBold, color: tokens.primary, fontSize: 14, marginTop: 8 },
});
