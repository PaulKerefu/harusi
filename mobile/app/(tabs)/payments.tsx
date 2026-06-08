import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function PaymentsScreen() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Payments</Text>
      <Text style={{ marginTop: 12, color: colors.muted }}>Manual recording first. Selcom Paylot webhook comes in the payment sprint.</Text>
    </View>
  );
}

