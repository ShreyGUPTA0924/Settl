// Only what the setup screen needs. Prompt 2 adds the rest from docs/DESIGN.md.
export const font = {
  unbounded600: 'Unbounded_600SemiBold',
  familjen400: 'FamiljenGrotesk_400Regular',
  familjen500: 'FamiljenGrotesk_500Medium',
  familjen600: 'FamiljenGrotesk_600SemiBold',
  familjen700: 'FamiljenGrotesk_700Bold',
} as const;

export const type = {
  amountHero: { fontFamily: font.unbounded600, fontSize: 44, lineHeight: 52 },
  amountLarge: { fontFamily: font.unbounded600, fontSize: 28, lineHeight: 36 },
  small: { fontFamily: font.familjen500, fontSize: 14, lineHeight: 20 },
} as const;
