import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Role, useAuthStore } from '@/store/useAuthStore';
import { colors } from '@/constants/colors';

const roles: Array<{ label: string; value: Role }> = [
  { label: 'Committee Admin', value: 'admin' },
  { label: 'Committee Member', value: 'member' },
  { label: 'Vendor', value: 'vendor' }
];

export default function RoleScreen() {
  const setRole = useAuthStore((state) => state.setRole);

  function chooseRole(role: Role) {
    setRole(role);
    router.replace(role === 'admin' ? '/(tabs)' : role === 'vendor' ? '/vendor' : '/contributor');
  }

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center', gap: 14, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>Chagua nafasi yako</Text>
      {roles.map((role) => (
        <Pressable
          key={role.value}
          onPress={() => chooseRole(role.value)}
          style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 16 }}
        >
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{role.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

