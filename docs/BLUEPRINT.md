# Settl blueprint

Decisions are final unless changed here. January 2027.

## The product

**For:** college students, friends, flatmates and family in India who share costs on trips, in flats and at dinners.

**Promise:** add an expense in five seconds, even with no signal, and always know who owes whom.

**Scope now:** used by friends and family, on free services, built to production standard. Android only. Keep the code free of needless Android-only shortcuts so iPhone stays possible, but spend no time on it.

### Why someone would switch

No limits and no ads is the entry ticket, not the reason: Tricount, Splid and others already offer that. UPI settling with receiver confirmation also exists, in SplitSaathi. Settl wins on the combination:

1. **Feel.** An interface people enjoy opening. Nobody in this category competes on it.
2. **Speed and offline.** Amount first, smart defaults, works in the hills with no network.
3. **Made for how Indian groups pay.** UPI, WhatsApp, a cash pool holder on trips.
4. **Trust.** "Settled" means the receiver agreed, and any balance can explain itself.

### People without the app

Add anyone by name. They are full members of the group: they can pay, owe and be settled with. If they install Settl later and open their invite, they take over that same seat with its history. This also covers friends on iPhones. In Phase 4 they also get a read-only web link.

## Features by phase

| Phase | Feature |
|---|---|
| 1 | Every screen designed and animated, on sample data |
| 2 | Groups, members, expenses (equal, exact, percent, shares, itemised, several payers), balances, fewest payments, settlements, edit history, search, categories, all saved on the phone |
| 3 | Google sign-in, sync across phones, invites by link, WhatsApp and Gmail, comments, live updates |
| 4 | UPI link and QR, receiver confirmation, share cards, receipt scanning, typed entry such as "dinner 1200 with Aarav, I paid", recurring expenses, cash pool, other currencies, charts, CSV export, Splitwise import, read-only web link |
| 5 | Push reminders, backups, accessibility and performance passes, privacy policy, release to friends |

Not building: a wallet, reading SMS, bank connections, streaks or badges for paying debts, budgets.

## Technology

| Part | Choice | Why |
|---|---|---|
| App | Expo SDK 58, React Native 0.88, TypeScript | One codebase, cloud builds, strong motion libraries |
| Navigation | Expo Router | Ships with Expo |
| Motion | Reanimated 4, Gesture Handler | Runs off the JavaScript thread, interruptible |
| Graphics | React Native Skia | The liquid needs a GPU shader |
| Sheets | @gorhom/bottom-sheet 5 | Gesture-driven |
| Lists | FlashList 2 | |
| Styling | StyleSheet plus typed tokens | No styling library to fight custom motion |
| State | Zustand for interface state | |
| Phone database | expo-sqlite with Drizzle (Phase 2) | Offline is the default, not a fallback |
| Cloud | Supabase free plan, Mumbai (Phase 3) | Postgres, Google sign-in, row-level security, live updates |
| Sign-in | Native Google sheet, then Supabase (Phase 3) | No browser redirect |
| Receipt reading | Gemini Flash through a Supabase function (Phase 4) | Key stays on the server |
| Maths checks | Python in `tools/.venv` (Phase 2) | See below |

**Why no Python server.** Free Python hosts sleep when idle and take about a minute to wake. Supabase does the same job without that wait.

**Where the Python virtual environment is used.** `tools/` holds a second, independent version of the split and settle maths. Tests run thousands of random trips through both versions and compare the results. The virtual environment isolates that Python code. The app itself is isolated by `package-lock.json` and the pinned Node version.

### Free plan limits that matter

- Expo builds: 15 Android builds a month. Phases 1 and 2 run in Expo Go and need none until the end.
- Supabase: 500 MB database, and a project pauses after a week without activity. A daily GitHub Action prevents that.
- Supabase has no backups on the free plan. A nightly encrypted export covers it in Phase 5.

Check these again when signing up. They change.

## Data model (shape fixed now so later phases fit)

- `groups`, `group_members` (`user_id` empty until the person joins), `expenses`, `expense_payers`, `expense_shares`, `expense_items`, `settlements`, `activity`
- IDs are created on the phone, so offline entries never clash.
- Changes are recorded as events (created, revised, deleted). Nothing with money is ever erased.
- Settlement states: `pending`, `confirmed`, `disputed`, `cancelled`. Only `confirmed` changes a balance.

## Money maths

- Largest-remainder method for percentages and shares. Ties break in a fixed order derived from the expense ID, so the extra paisa does not always land on one person.
- Fewest payments: exact method for up to 15 people with a balance, simple matching above that. Same answer on every phone.
- Itemised bills: tax, service and discount are spread in proportion to each person's items.

## The legal line

RBI rules on payment aggregators cover businesses that collect customer money and pass it to merchants ([RBI Master Direction, 2025](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896)). Settl only opens the user's own UPI app and records what people say happened. A wallet, a pot of real money or fees on payments would change that. This is a plain reading, not legal advice.

## Phases

| Phase | Ends when |
|---|---|
| 1. Interface | Every screen runs on your phone from sample data and feels right |
| 2. Money engine and phone storage | You can run a real trip on one phone, offline, and the maths is proven |
| 3. Accounts and sync | Two phones share a group and stay in step after being offline |
| 4. UPI and smart features | A real debt is settled through UPI and confirmed |
| 5. Hardening and release | Friends have it installed and a backup has been restored once as a test |
