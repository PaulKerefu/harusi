import QRCode from 'react-native-qrcode-svg';
import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export default function InvitationScreen() {
  const payload = 'harusiyangu://invitation/demo';

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Invitation QR</Text>
      <QRCode value={payload} size={220} />
      <Text style={{ color: colors.muted }}>Backend-linked invitation payload</Text>
    </View>
  );
}

