import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function MeetingsScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 12, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Meetings</Text>
      <Link href="/meeting" style={{ color: colors.primary, fontWeight: '700' }}>Start meeting notes</Link>
    </View>
  );
}

