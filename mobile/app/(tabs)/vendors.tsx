import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function VendorsTabScreen() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Vendors</Text>
      <Text style={{ marginTop: 12, color: colors.muted }}>Marketplace is planned for v2 after the committee workflow is proven.</Text>
    </View>
  );
}

