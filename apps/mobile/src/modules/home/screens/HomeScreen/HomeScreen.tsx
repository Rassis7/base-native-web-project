import { Link } from 'expo-router';
import { View } from 'react-native';

import { Text } from '@/shared/design-system';

export function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white px-6">
      <Text variant="heading1">Home</Text>
      <Text variant="body" className="text-gray-600">
        Bootstrap da plataforma mobile
      </Text>
      <Link href="/login">
        <Text variant="body" weight="semibold" className="text-blue-600">
          Ir para Login
        </Text>
      </Link>
    </View>
  );
}
