import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { useContributorStore } from '@/store/useContributorStore';

export default function AdminHomeScreen() {
  const summary = useContributorStore((state) => state.summary());

  return (
    <View style={{ flex: 1, padding: 20, gap: 18, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Dashboard</Text>
      <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 16, gap: 8 }}>
        <Text style={{ color: colors.muted }}>Total pledged</Text>
        <Text style={{ fontSize: 24, fontWeight: '800' }}>TZS {summary.pledged.toLocaleString()}</Text>
      </View>
      <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 16, gap: 8 }}>
        <Text style={{ color: colors.muted }}>Collected</Text>
        <Text style={{ fontSize: 24, fontWeight: '800' }}>TZS {summary.paid.toLocaleString()}</Text>
      </View>
      <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 16, gap: 8 }}>
        <Text style={{ color: colors.muted }}>Deficit</Text>
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.danger }}>TZS {summary.deficit.toLocaleString()}</Text>
      </View>
    </View>
  );
}

