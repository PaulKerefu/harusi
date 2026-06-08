import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function ContributorScreen() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>My Contribution</Text>
      <Text style={{ marginTop: 12, color: colors.muted }}>Member statement and invitation access will live here.</Text>
    </View>
  );
}

