import { StyleSheet, Text, View } from 'react-native';

import { colour } from '@/design/tokens/colour';
import { space } from '@/design/tokens/space';
import { font, type } from '@/design/tokens/type';

// Fixed text for checking the fonts on a phone, not a formatted amount.
const SAMPLE = '₹12,34,567.50';

/** Temporary first screen. Prompt 3 replaces it with Home. */
export function FontCheckScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.name}>Settl</Text>
      <View>
        <Text style={styles.label}>Unbounded</Text>
        <Text style={styles.unbounded}>{SAMPLE}</Text>
      </View>
      <View>
        <Text style={styles.label}>Familjen Grotesk</Text>
        <Text style={styles.familjen}>{SAMPLE}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: space.xl,
    paddingHorizontal: space.screenEdge,
    backgroundColor: colour.ink,
  },
  name: { ...type.amountHero, color: colour.chalk },
  label: { ...type.small, color: colour.mist, marginBottom: space.xs },
  unbounded: { ...type.amountLarge, color: colour.chalk },
  familjen: { ...type.amountLarge, fontFamily: font.familjen700, color: colour.chalk },
});
