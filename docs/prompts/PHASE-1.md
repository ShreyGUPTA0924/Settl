# Phase 1: the interface

Five prompts. Paste one, let Claude Code finish, check it on your phone, then paste the next. Start a new Claude Code session for each one (`/clear`), because the docs carry everything it needs.

Phase 1 has no accounts, no server and no saved data. Everything runs on sample data so the look and feel can be settled first.

---

## Prompt 1: project setup

```
Read CLAUDE.md, docs/BLUEPRINT.md and docs/DESIGN.md fully. Then do only this setup step.

Goal: a clean, empty Expo app that opens on my Android phone, with all Phase 1 libraries installed and checks passing.

1. Check my machine first: Node version (need 22 LTS or newer), npm, git. If something is missing, stop and tell me the exact install command for Windows.
2. In this folder, run git init with branch main. Add the remote https://github.com/ShreyGUPTA0924/Settl.git and confirm it is empty with git ls-remote. If it is not empty, stop and tell me. Never force-push.
3. Create a root .gitignore covering node_modules, .expo, dist, .env, .env.*, tools/.venv, __pycache__, ios, android and signing keys. Keep .env.example allowed. Add .nvmrc with my Node major version.
4. Create the app: npx create-expo-app@latest mobile --template default@sdk-58
   Git must already exist, so the app does not get its own nested .git folder. Confirm there is no mobile/.git.
   Then run its reset script, answering "n" so the demo files are deleted, and remove the script.
5. Configure app.json: name "Settl", slug "settl", scheme "settl", Android package "com.shreygupta.settl", platforms android only, portrait, dark interface style, splash and background colour #0E0D1A. Keep typed routes and React Compiler on.
6. From mobile/, install with npx expo install:
   @shopify/react-native-skia @shopify/flash-list expo-haptics expo-sensors expo-navigation-bar expo-clipboard expo-localization expo-crypto react-native-svg react-native-keyboard-controller
   Then with npm install:
   @gorhom/bottom-sheet zustand zod lucide-react-native @expo-google-fonts/unbounded @expo-google-fonts/familjen-grotesk
   Dev only:
   jest-expo and jest (through expo install), @jest/globals, fast-check@4, eslint, eslint-config-expo, prettier
   Use fast-check 4, not 5: version 5 does not load in Jest here.
7. Set up strict TypeScript, ESLint (flat config), Prettier and Jest with the jest-expo preset. Add an ESLint rule that rejects raw hex colours outside src/design. Add the script "check" that runs types, lint and tests.
8. Create the folders listed in CLAUDE.md. Load only the font weights DESIGN.md uses, imported one by one, and hold the splash screen until they are ready.
9. Add a GitHub Actions workflow that runs npm ci and npm run check in mobile/ on every push.
10. Make the first screen plain: ink background, "Settl" in Unbounded and ₹12,34,567.50 in both fonts, so I can confirm the fonts and the rupee sign on my phone.

Verify: npm run check passes, npx expo-doctor is clean (report anything it flags), and npx expo export --platform android completes.

Commit as "chore: set up project" and push to main. Create docs/LOG.md with the first entry.

Finish by telling me, step by step, how to open the app on my phone with Expo Go, including what to do if my phone and laptop cannot see each other on the same Wi-Fi.
```

**Check on your phone:** the app opens, both fonts show, and ₹ is a proper symbol in both.

---

## Prompt 2: design system and the liquid

```
Read CLAUDE.md and docs/DESIGN.md, look at docs/reference/level-states.png, and read docs/reference/level.sksl. Do only this step. Work on a branch called phase-1.

Goal: every building block exists and can be seen and touched in the design gallery. No real screens yet.

1. src/design/tokens: colour, type, space, radius and springs exactly as in DESIGN.md, typed. Write a test that measures the contrast of every allowed text and background pair and fails below 4.5:1. haze on peak is not an allowed pair.
2. src/money: integer paise only.
   - formatPaise with Indian grouping, paise hidden on whole rupees, and a spoken version for screen readers
   - splitEqually with the largest-remainder rule
   - a safe calculator for the keypad (+ − × ÷ with normal precedence, no eval, rounds only at the end)
   Cover these with property tests: shares always add up to the total, no share differs from another by more than 1 paisa in an equal split, same input gives same output. Include ₹100 split 3 ways and ₹0.01 split 2 ways. Test Indian grouping on the phone too, since the phone's JavaScript engine is not Node.
3. Primitives: Text, Pressable with touch response, Button (main, quiet, danger; loading and disabled), IconButton, TextField, Amount, RollingAmount (fixed-width digit cells, interruptible), Avatar (with a dashed ring for people not on Settl yet), AvatarStack, Row, SectionHeading, SegmentedControl, Switch, Chip, Sheet, Toast, Skeleton, EmptyState, ErrorState.
4. The Level, as described in DESIGN.md, built from level.sksl with Skia's runtime effect and shared values. All behaviour counts: height from balance, tilt, drag, slosh on change, flat when settled, and the frame loop stopping after 6 seconds idle, on lost focus and in the background. Show me how you confirmed the loop really stops.
5. Hold to settle, as its own component using The Level.
6. Reduced motion and the "Reduce effects" setting work everywhere from the start.
7. The gallery screen, in development builds only: every component in every state, with controls to change the Level's balance, trigger a settle and switch reduced motion.

Do not use blur. Do not invent colours. If a component looks plain, leave it plain: the liquid is the loud part.

Verify with npm run check and an Android export. Commit in sensible pieces and push the branch.

Then stop. List exactly what I should try in the gallery. I will approve the look before any screen is built.
```

**Check on your phone:** tilt it, drag the liquid, hold to settle and let go early. This is the moment to ask for changes, because every screen is built from these pieces.

---

## Prompt 3: home and add expense

```
Read CLAUDE.md and docs/DESIGN.md. Look through src/design so you reuse what exists. Do only this step, on the phase-1 branch.

Goal: the two screens people use most, working on sample data, feeling finished.

1. src/data: interfaces for groups, members, expenses, settlements and activity, matching the data model in BLUEPRINT.md, plus an in-memory version fed by src/mocks. Screens use hooks over these interfaces. Adding an expense really updates the in-memory data, so balances change on screen.
2. src/mocks: a believable set. A Manali trip with 6 people, a flat with 3, a dinner group with 9, and one fully settled group. Include two people not on Settl yet, one expense with two payers, one uneven split and one amount with paise. Compute every balance from the expenses. Write a test that each group's balances add up to zero.
3. The navigation shell: Home, Groups, People and the add button, as in DESIGN.md. Android's back gesture must work correctly, including closing sheets first.
4. Home, with its empty, loading and error states. Cover all three money states: owed, owing, all settled.
5. Add expense:
   - amount first, with the calculator keypad
   - Save enabled as soon as there is an amount, with the last-used group and an equal split assumed
   - payer, including several payers
   - split methods Equal, Exact, Percent, Shares and Items
   - Pour to split for up to 6 people, rows above that, both usable with a screen reader
   - Save disabled with a plain reason when Exact or Percent do not add up
   - closing with unsaved input asks first
6. After saving, the sheet closes, Home's amount rolls and the liquid moves to its new level, as one continuous movement.

Target: from Home, a simple equal expense takes five seconds or less. Count the taps and tell me the number.

Test the split logic with property tests, including pouring: after any sequence of pours, the shares still add up exactly.

Verify with npm run check and an Android export. Commit, push, stop, and tell me what to check by hand.
```

**Check on your phone:** time yourself adding "Chai, ₹120". Pour between two people and watch the total stay fixed.

---

## Prompt 4: all remaining screens

```
Read CLAUDE.md and docs/DESIGN.md. Look through src/design, src/data and the existing screens so the new ones match. Do only this step, on the phase-1 branch.

Goal: every screen in DESIGN.md exists, is connected, and uses sample data.

Build in this order, committing after each:
1. Groups list and create group. Adding people by name alone is the first option.
2. Group: header Level that collapses with scrolling, Expenses by day, Balances. Opening a group grows its name and liquid from the row into the header. If shared transitions are unreliable in the installed Reanimated version, build this as a measured overlay and tell me.
3. Expense detail, with edit (reusing add expense), delete with undo, and edit history.
4. People list and Person.
5. Settle up, ending in hold to settle, then "Waiting for Aarav to confirm". In Phase 1 the UPI option shows the payment details and a copy button. Do not open a real UPI app yet.
6. Activity.
7. Profile and settings, including Reduce effects and haptics, both working.
8. Welcome. "Continue with Google" goes straight to Home for now, and is marked in code as Phase 3 work.

Tapping a balance explains it: list the expenses and payments that add up to that number, and the sum must match.

Every list needs empty, loading and error states. Add a developer switch in the gallery to force each state.

Walk through every route yourself in code and confirm there are no dead ends. Verify with npm run check and an Android export. Push, stop, and give me a screen-by-screen checklist.
```

**Check on your phone:** go through every screen once, including with the font size at its largest.

---

## Prompt 5: polish and a real install

```
Read CLAUDE.md and docs/DESIGN.md. Do only this step, on the phase-1 branch.

Goal: Phase 1 is smooth on a real phone, accessible, and installed as a proper app.

1. Review every screen against DESIGN.md and write docs/PHASE-1-REVIEW.md listing each mismatch. Look for: raw values, repeated card styling, glow in the wrong place, colours used outside their meaning, all-caps labels, vague button text, missing states. Fix them.
2. Accessibility: every control has a role and a label, amounts are read out in words with who owes whom, focus order makes sense, touch targets are 48 dp or more, and layouts hold at 200% text size.
3. Performance review in code: nothing animates through React state, list rows do not re-render needlessly, only one animating canvas is ever on screen, and the liquid stops when idle.
4. Design the app icon and splash from the liquid idea: a tilted surface line finding level. Make the Android adaptive layers and the single-colour version. Show me before finalising.
5. Set up eas.json with a "preview" profile that produces an installable APK. Ask me to log in and run the build myself. I have 15 free Android builds a month, so check everything else first and do not start builds on your own.
6. Once I have installed the APK, guide me through measuring frame rate on Home, in the group scroll and while pouring, and through a battery check with Home left open for 10 minutes. Fix what falls short of the limits in DESIGN.md.

When I confirm, merge phase-1 into main, tag v0.1.0, and finish docs/LOG.md with everything deferred to later phases.
```

**Done when:** the installed app feels smooth, every screen is reachable, and you would happily show it to a friend.

Then ask for the Phase 2 prompts, and bring `docs/LOG.md` with you so they build on what was really made.
