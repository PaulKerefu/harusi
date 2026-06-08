import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { validateGateScan } from '@/lib/api';
import { colors } from '@/constants/colors';

export default function GateScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [status, setStatus] = useState('Scan invitation QR');

  if (!permission?.granted) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: colors.background }}>
        <Text>Camera permission is required.</Text>
        <Pressable onPress={requestPermission} style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 14 }}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Allow camera</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={async ({ data }) => {
          const result = await validateGateScan({ qrPayload: data });
          setStatus(result.message);
        }}
      />
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>{status}</Text>
      </View>
    </View>
  );
}

