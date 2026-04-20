import { Stack } from 'expo-router';

import AssistantHeaderButton from '@/components/AssistantHeaderButton';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function SkillsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: tokens.primary,
        headerTitleStyle: { fontFamily: fonts.display, fontSize: 18 },
        headerRight: () => <AssistantHeaderButton section="skills" />,
      }}>
      <Stack.Screen name="index" options={{ title: 'Skills hub' }} />
      <Stack.Screen name="linkedin" options={{ title: 'LinkedIn import' }} />
    </Stack>
  );
}
