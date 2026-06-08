import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function VendorScreen() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Vendor Portal</Text>
      <Text style={{ marginTop: 12, color: colors.muted }}>Vendor listings and bookings are v2.</Text>
    </View>
  );
}

