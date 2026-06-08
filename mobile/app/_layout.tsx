import { Stack } from 'expo-router';
import '../global.css';
import { View, Text } from 'react-native';

export default function RootLayout() {
  try {
    return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="contributor" />
        <Stack.Screen name="meeting" />
        <Stack.Screen name="invitation" />
        <Stack.Screen name="gate" />
        <Stack.Screen name="vendor" />
        <Stack.Screen name="post-wedding" />
      </Stack>
    );
  } catch (error) {
    console.error('RootLayout Error:', error);
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>
          App Error: {String(error)}
        </Text>
      </View>
    );
  }
}
        </Text>
      </View>
    );
  }
}
