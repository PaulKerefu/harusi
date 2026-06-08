import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { verifyOtp } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/constants/colors';

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const setSession = useAuthStore((state) => state.setSession);
  const [code, setCode] = useState('');

  async function verify() {
    const session = await verifyOtp({ phone, code });
    setSession(session);
    router.replace('/(auth)/role');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 18, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Weka OTP</Text>
      <Text style={{ color: colors.muted }}>Tumetuma ujumbe kwenda {phone}.</Text>
      <TextInput
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 14, fontSize: 22 }}
      />
      <Pressable onPress={verify} style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 16, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '700' }}>Thibitisha</Text>
      </Pressable>
    </View>
  );
}

