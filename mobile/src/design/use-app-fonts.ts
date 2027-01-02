// One import per weight. Importing from the package root would bundle every weight.
import { FamiljenGrotesk_400Regular } from '@expo-google-fonts/familjen-grotesk/400Regular';
import { FamiljenGrotesk_500Medium } from '@expo-google-fonts/familjen-grotesk/500Medium';
import { FamiljenGrotesk_600SemiBold } from '@expo-google-fonts/familjen-grotesk/600SemiBold';
import { FamiljenGrotesk_700Bold } from '@expo-google-fonts/familjen-grotesk/700Bold';
import { Unbounded_600SemiBold } from '@expo-google-fonts/unbounded/600SemiBold';
import { useFonts } from 'expo-font';

import { font } from './tokens/type';

/** True once the fonts are usable, or have failed and the system font will stand in. */
export function useAppFonts(): boolean {
  const [loaded, error] = useFonts({
    [font.unbounded600]: Unbounded_600SemiBold,
    [font.familjen400]: FamiljenGrotesk_400Regular,
    [font.familjen500]: FamiljenGrotesk_500Medium,
    [font.familjen600]: FamiljenGrotesk_600SemiBold,
    [font.familjen700]: FamiljenGrotesk_700Bold,
  });
  return loaded || error !== null;
}
