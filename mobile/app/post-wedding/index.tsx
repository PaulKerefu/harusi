import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { draftThankYou } from '@/lib/api';
import { colors } from '@/constants/colors';
import { Tone } from '@/types';

const tones: Tone[] = ['neutral', 'christian', 'muslim'];

export default function PostWeddingScreen() {
  const [tone, setTone] = useState<Tone>('neutral');
  const [message, setMessage] = useState('');

  async function generate() {
    const result = await draftThankYou({ tone, recipientName: 'Mgeni wetu' });
    setMessage(result.message);
  }

  return (
    <View style={{ flex: 1, padding: 20, gap: 14, backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Shukrani</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {tones.map((item) => (
          <Pressable
            key={item}
            onPress={() => setTone(item)}
            style={{ borderWidth: 1, borderColor: item === tone ? colors.primary : colors.border, borderRadius: 8, padding: 10 }}
          >
            <Text style={{ textTransform: 'capitalize' }}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={generate} style={{ backgroundColor: colors.primary, borderRadius: 8, padding: 16, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '700' }}>Draft message</Text>
      </Pressable>
      {message ? <Text style={{ lineHeight: 22 }}>{message}</Text> : null}
    </View>
  );
}

