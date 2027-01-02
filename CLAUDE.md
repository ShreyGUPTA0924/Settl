# Settl

Android app for splitting expenses with friends and family. Think Splitwise, with no ads, no limits, full offline use, UPI settling, and a far better interface. The interface is the main feature.

Read before working: `docs/BLUEPRINT.md` (what and why), `docs/DESIGN.md` (look, motion, screens). Current phase prompts are in `docs/prompts/`.

## How to work with me

- Do only the step I ask for, then stop. End with: what you built, what to check on my phone, and anything you skipped or are unsure about.
- I am on Windows. Give commands that run in PowerShell. My project path contains a space, so quote paths.
- Never say something works unless you ran it. If only I can check it (feel, smoothness, haptics), list it for me to check.
- Ask before adding a dependency that is not in the blueprint, changing a token in `DESIGN.md`, or changing folder structure.
- If the docs and reality disagree (an API changed, a version conflicts), tell me and propose a fix. Do not silently work around it.
- Keep `docs/LOG.md`: one short dated entry per step with decisions made and things deferred.

## Commands (run inside `mobile/`)

- `npx expo start --go` runs the app in Expo Go (Phases 1 and 2)
- `npm run check` runs types, lint and tests. It must pass before every commit.
- `npx expo install <pkg>` for anything with native code, so versions match the SDK. `npm install` only for pure JavaScript packages.
- `npx expo-doctor` after any dependency change

## Structure

```
mobile/            the Expo app (npm, own lockfile)
  src/app/         routes only: each file renders one screen component
  src/features/    one folder per feature: screens, hooks, feature components
  src/design/      tokens, motion, primitives, liquid
  src/money/       pure money functions, no React imports
  src/data/        repository interfaces and their implementations
  src/mocks/       typed fixtures (Phase 1)
tools/             Python, with its virtual environment in tools/.venv (Phase 2)
supabase/          migrations, functions, database tests (Phase 3)
docs/
```

## Money rules (never break these)

- Amounts are integers in paise. Never use floats for money, not even briefly.
- Shares of an expense must add up to the expense exactly. Leftover paise go to members in a fixed, repeatable order.
- Balances are always computed from expenses and settlements. Never store a balance.
- Format only through `src/money/format.ts`, with Indian grouping (₹1,00,000).
- An expense points to a group member, never to a user account. People without the app can be members.

## Code rules

- TypeScript strict. No `any`, no `@ts-ignore`.
- Colours, spacing, radii, type sizes and springs come from `src/design`. No raw hex values or spring numbers anywhere else.
- Screens read data through hooks over `src/data` interfaces, never from fixtures directly. Phase 2 swaps the implementation without touching screens.
- React Compiler is on: read and write shared values with `.get()` and `.set()`, not `.value`.
- Animation runs on the UI thread through shared values. Never drive an animation with React state.
- Import icons and fonts one by one (`lucide-react-native/icons/droplet`, `@expo-google-fonts/unbounded/600SemiBold`). Importing from the package root bundles everything.
- FlashList is v2: it has no `estimatedItemSize`.
- Expo changes every release. Check the docs for the installed SDK before using an Expo API.

## Safety

- The GitHub repo is public. Never commit keys, `.env` files or real people's data. `EXPO_PUBLIC_*` values end up inside the app, so treat them as public.
- Settl records debts. It never holds, collects or moves money. Payments happen in the user's own UPI app.
- Never request SMS permission.
