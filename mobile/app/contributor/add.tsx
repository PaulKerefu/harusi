import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { tiers } from '@/constants/tiers';
import { colors } from '@/constants/colors';
import { useContributorStore } from '@/store/useContributorStore';

export default function AddContributorScreen() {
  const addContributor = useContributorStore((state) => state.addContributor);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+255');
  const tier = tiers[0];

  function save() {
    addContributor({
      id: Date.now().toString(),
      name,
      phone,
      tier: tier.name,
      pledged: tier.amount,
      paid: 0
    });
    router.back();
  }

  return (
    <View style={{ flex: 1, padding: 20, gap: 14, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Add Contributor</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Full name" style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 14 }} />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Phone" keyboardType="phone-pad" style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 14 }} />
      <Text style={{ color: colors.muted }}>Default tier: {tier.name} · TZS {tier.amount.toLocaleString()}</Text>
      <Pressable onPress={save} style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 16, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '700' }}>Save</Text>
      </Pressable>
    </View>
  );
}

