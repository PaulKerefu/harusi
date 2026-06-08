import { Tabs } from 'expo-router';

export default function AdminTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="guests" options={{ title: 'Guests' }} />
      <Tabs.Screen name="payments" options={{ title: 'Payments' }} />
      <Tabs.Screen name="meetings" options={{ title: 'Meetings' }} />
      <Tabs.Screen name="vendors" options={{ title: 'Vendors' }} />
    </Tabs>
  );
}

