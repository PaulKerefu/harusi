import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { requestOtp } from '@/lib/api';
import { colors } from '@/constants/colors';

export default function PhoneScreen() {
  const [phone, setPhone] = useState('+255');
  const [loading, setLoading] = useState(false);

  async function continueToOtp() {
    setLoading(true);
    try {
      await requestOtp({ phone });
      router.push({ pathname: '/(auth)/otp', params: { phone } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 18, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text }}>Harusi Yangu</Text>
      <Text style={{ fontSize: 16, color: colors.muted }}>Ingia kwa namba yako ya simu.</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 14, fontSize: 18 }}
      />
      <Pressable
        onPress={continueToOtp}
        disabled={loading}
        style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 16, alignItems: 'center' }}
      >
        <Text style={{ color: 'white', fontWeight: '700' }}>{loading ? 'Inatuma...' : 'Endelea'}</Text>
      </Pressable>
    </View>
  );
}

