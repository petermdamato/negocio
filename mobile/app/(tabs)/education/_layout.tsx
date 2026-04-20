import { Stack } from 'expo-router';

import AssistantHeaderButton from '@/components/AssistantHeaderButton';
import { fonts } from '@/constants/Typography';
import { tokens } from '@/theme/tokens';

export default function EducationStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: tokens.primary,
        headerTitleStyle: { fontFamily: fonts.display, fontSize: 18 },
        headerRight: () => <AssistantHeaderButton section="education" />,
      }}>
      <Stack.Screen name="index" options={{ title: 'Education' }} />
      <Stack.Screen name="pathways" options={{ title: 'Pathways' }} />
      <Stack.Screen name="pathway/[id]" options={{ title: 'Pathway' }} />
      <Stack.Screen name="job-fit" options={{ title: 'Skills → jobs' }} />
      <Stack.Screen name="cost" options={{ title: 'School costs' }} />
      <Stack.Screen name="applications" options={{ title: 'Applications' }} />
    </Stack>
  );
}
