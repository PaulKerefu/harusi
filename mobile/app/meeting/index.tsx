import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { draftMeetingMinutes } from '@/lib/api';
import { colors } from '@/constants/colors';

export default function MeetingScreen() {
  const [notes, setNotes] = useState('');
  const [draft, setDraft] = useState('');

  async function generate() {
    const result = await draftMeetingMinutes({ notes });
    setDraft(result.minutes);
  }

  return (
    <View style={{ flex: 1, padding: 20, gap: 14, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Meeting Notes</Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        multiline
        placeholder="Write secretary notes..."
        style={{ minHeight: 160, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 14, textAlignVertical: 'top' }}
      />
      <Pressable onPress={generate} style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 16, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '700' }}>Draft minutes</Text>
      </Pressable>
      {draft ? <Text style={{ lineHeight: 22 }}>{draft}</Text> : null}
    </View>
  );
}

