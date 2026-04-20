import { Stack } from 'expo-router';

import AssistantHeaderButton from '@/components/AssistantHeaderButton';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function TrainingStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: tokens.primary,
        headerTitleStyle: { fontFamily: fonts.display, fontSize: 18 },
        headerRight: () => <AssistantHeaderButton section="training" />,
      }}>
      <Stack.Screen name="index" options={{ title: 'Training' }} />
      <Stack.Screen name="programs" options={{ title: 'Programs' }} />
      <Stack.Screen name="progress" options={{ title: 'Progress' }} />
      <Stack.Screen name="coach" options={{ title: 'AI study coach' }} />
    </Stack>
  );
}
