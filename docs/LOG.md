# Log

One short entry per step: what was decided, what was put off.

## 2027-01-02: project setup (Phase 1, prompt 1)

Built: Expo SDK 58 app in `mobile/`, all Phase 1 libraries, types + lint + tests behind `npm run check`, a GitHub Actions check on every push, and a plain first screen for checking the fonts.

Decided:

- Node 22 is pinned in `.nvmrc`. CI reads the same file.
- ESLint is version 9, not 10. npm resolved to 9 alongside `eslint-config-expo`. npm marks version 9 as no longer supported. Revisit when Expo's config moves on.
- The raw hex rule is in `mobile/eslint/no-raw-hex.js`, with a property test. `app.json` is the one place outside `src/design` that holds a hex colour, because JSON cannot import tokens.
- `npm run lint` also checks Prettier formatting. `npm run format` fixes it.
- TypeScript also has `noUncheckedIndexedAccess` on, so reading past the end of a list is a type error.
- `.gitattributes` forces LF line endings, so Prettier gives the same answer on Windows and in CI.
- Fonts load at runtime through `useFonts`, which works in Expo Go.

Put off:

- `src/design/tokens` holds only the values the first screen uses. Prompt 2 adds the rest.
- The app icon and splash image are still Expo's placeholders.
- The template's extra files and packages are still there: `mobile/README.md`, `mobile/LICENSE`, `mobile/AGENTS.md`, `mobile/.claude`, and the web and iOS packages it came with.
- `src/features/setup` is temporary. Home replaces it in prompt 3.
