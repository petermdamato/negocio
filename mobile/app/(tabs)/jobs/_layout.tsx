import { Stack } from 'expo-router';

import AssistantHeaderButton from '@/components/AssistantHeaderButton';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function JobsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: tokens.primary,
        headerTitleStyle: { fontFamily: fonts.display, fontSize: 18 },
        headerRight: () => <AssistantHeaderButton section="jobs" />,
      }}>
      <Stack.Screen name="index" options={{ title: 'Job seeking' }} />
      <Stack.Screen name="interview" options={{ title: 'Interview prep' }} />
      <Stack.Screen name="salary" options={{ title: 'Salary comparison' }} />
      <Stack.Screen name="negotiate" options={{ title: 'Live negotiation' }} />
    </Stack>
  );
}
