import { Link } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { useContributorStore } from '@/store/useContributorStore';

export default function GuestsScreen() {
  const contributors = useContributorStore((state) => state.contributors);

  return (
    <View style={{ flex: 1, padding: 20, gap: 14, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Contributors</Text>
      <Link href="/contributor/add" style={{ color: colors.primary, fontWeight: '700' }}>Add contributor</Link>
      <FlatList
        data={contributors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: 14 }}>
            <Text style={{ fontSize: 16, fontWeight: '700' }}>{item.name}</Text>
            <Text style={{ color: colors.muted }}>{item.tier} · TZS {item.paid.toLocaleString()} paid</Text>
          </View>
        )}
      />
    </View>
  );
}

