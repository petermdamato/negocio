import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import type { AppSection } from '@/lib/negoshPersona';
import { tokens } from '@/theme/tokens';

type Props = {
  section: AppSection;
};

export default function AssistantHeaderButton({ section }: Props) {
  return (
    <Link
      href={{ pathname: '/assistant', params: { section } }}
      asChild
      accessibilityLabel="Open AI assistant">
      <Pressable style={{ marginRight: 16, padding: 4 }}>
        {({ pressed }) => (
          <FontAwesome
            name="comments"
            size={22}
            color={tokens.primary}
            style={{ opacity: pressed ? 0.55 : 1 }}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        )}
      </Pressable>
    </Link>
  );
}
