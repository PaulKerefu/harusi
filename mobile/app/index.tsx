import { Redirect } from 'expo-router';
import { View, Text } from 'react-native';
import { useEffect, useState } from 'react';

export default function IndexScreen() {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Test basic navigation after a small delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // For now, just redirect to auth screen to test basic routing
  return <Redirect href="/(auth)/phone" />;
}

