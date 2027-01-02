# Settl design

## The idea: money finds its level

To settle also means what a liquid does when it comes to rest. Settl shows money as glowing liquid. When someone owes, the surface tilts and moves. When everyone is square, it goes flat and calm.

`docs/reference/level-states.png` shows the three states. `docs/reference/level.sksl` is the working shader that drew them. Match that picture.

The liquid is the one loud element. Everything around it is quiet: dark ink, plain rows, confident type. That contrast is what makes it feel premium. If a screen feels busy, remove things. Do not add glow.

Other apps are useful for studying principles: Cash App for amount-first entry, Apple Fitness for glow that means something, Linear for restraint, Arc for a colour per space. Do not reproduce any app's layout, icons or artwork. Settl should be recognisable with the logo covered.

## Colour

| Token | Hex | Use |
|---|---|---|
| `ink` | #0E0D1A | App background |
| `well` | #171628 | Inputs, sheet background |
| `lift` | #211F38 | Raised surfaces, pressed rows |
| `peak` | #2C2A4A | Top layer: toast, menu |
| `hairline` | #3A3760 | Dividers, decoration only |
| `outline` | #7A7599 | Borders that identify a control |
| `chalk` | #F4F1FF | Main text |
| `mist` | #B4AFD0 | Secondary text |
| `haze` | #8F8AB0 | Hints; not on `peak` |
| `tide` | #2EF2D2 | Money coming to you |
| `ember` | #FF8A3D | Money you owe |
| `calm` | #CFC7FF | Settled |
| `pulse` | #FF6FB5 | Actions: main button, selection, focus |
| `alert` | #FF6B6B | Errors and deleting only |
| Group hues | grape #A58BFF, sky #5CB8FF, lemon #FFE15C, fern #9BE564 | A group's own colour |

All text pairs above were measured and pass WCAG AA (4.5:1). Rules:

- Text on a neon fill is always `ink`, never white.
- `tide`, `ember` and `calm` mean money state and nothing else. `pulse` means "you can act here" and nothing else.
- Never rely on colour alone. Say "You owe" or "You'll get back" in words every time. Some colour-blind people cannot tell `tide` from `pulse`.
- Text sits on `ink` or a solid surface, not across the bright part of the liquid.
- Glow belongs to the liquid's surface line, the focused control and a success moment. Nowhere else.
- No purple-to-blue gradient backgrounds, no glass cards, no blur. Real blur is slow on budget Android phones, and this design does not need it.

## Type

Both are free Google fonts, installed from npm. Both contain ₹.

- **Unbounded** (600): amounts, screen titles, the keypad. Wide and rounded, slightly strange. Keep titles to about 16 characters.
- **Familjen Grotesk** (400, 500, 600, 700): everything else. Its digits share one width, so columns line up.

| Token | Font | Size / line | Use |
|---|---|---|---|
| `amountHero` | Unbounded 600 | 44 / 52 | Home balance, add-expense amount |
| `amountLarge` | Unbounded 600 | 28 / 36 | Group and person balance |
| `title` | Unbounded 600 | 22 / 30 | Screen titles |
| `heading` | Familjen 700 | 19 / 26 | Section headings |
| `body` | Familjen 500 | 17 / 24 | Rows, default |
| `bodyStrong` | Familjen 700 | 17 / 24 | Names, row amounts |
| `small` | Familjen 500 | 14 / 20 | Secondary lines |

- Sentence case everywhere. No all-caps labels, no letter-spaced labels above headings, no dot-separated strings of details, no arrows after button text.
- `amountHero` shrinks to fit on one line: test ₹12,34,567.50 on a 360 dp wide screen.
- Drop ".00" on whole rupees. Show paise only when there are some.
- Layout must hold at 200% system font size.

## Shape and space

- Spacing: 4, 8, 12, 16, 24, 32, 48, 64. Screen edge is 24.
- Radii differ by role: inputs 14, row press highlight 18, sheets 32 on the top corners, buttons fully round. Do not put one radius on everything.
- Content is left-aligned. Only the keypad and its amount are centred.
- Lists are rows separated by space and hairlines, not stacks of cards.
- Touch targets are at least 48 dp. The main action sits within thumb reach.

## Motion

| Spring | Damping / stiffness (mass 1) | Use |
|---|---|---|
| `touch` | 40 / 800 | Press, toggle, chip |
| `move` | 32 / 380 | Sheets, screens, rows changing place |
| `pour` | 12 / 120 | The liquid only: overshoots, then settles |
| `calm` | 28 / 200 | Liquid going flat, large fades |

- Touch first: while a finger is down, things follow it exactly. On release, pass the finger's speed into the spring.
- Everything can be interrupted and reversed mid-way.
- Movement explains a change. No fade-and-slide-up on every section, no looping decoration except the liquid.
- Things keep their identity between screens: a group's name and liquid grow from its row into its header.
- Amounts roll digit by digit, each digit in a fixed-width cell.
- Haptics: light on key press, selection tick when a split snaps, success when a debt settles. Nothing else.
- Reduced motion on: liquid is still, springs become 150 ms fades, no tilt sensor. The app must still look finished.

## The signature pieces

### 1. The Level

The liquid on Home and at the top of each group and person. One component, `<Level net={paise} scale={paise} hue? />`.

- `net` above zero: `tide`. Below zero: `ember`. Zero: `calm`, flat.
- Fill height follows the size of the balance on a soft curve, limited to between 25% and 60% of its area so text above stays clear.
- It tilts gently with the phone (30 readings a second, smoothed, at most 6 degrees) and sloshes when dragged or when the amount changes.
- After 6 seconds without input it slows to a stop and the frame loop ends. It also stops when the screen loses focus or the app goes to the background. A liquid nobody is touching must cost no battery.

### 2. Pour to split

In add expense, each person is a vertical vessel filled to their share. Drag between two vessels and the liquid pours from one to the other. The total never changes, so the split is always valid.

- Snaps, with a tick, to equal shares and to round ₹10 steps.
- Tap a vessel to type an exact amount. Tap an avatar to leave someone out; their share pours into the others.
- Up to 6 people show as vessels. Above 6, use rows with a horizontal fill and the same gestures.
- Every vessel is also adjustable with a screen reader: increase and decrease by ₹10.

### 3. Hold to settle

On settling, press and hold. The ember drains out as you hold. Let go early and it pours back. Complete it and the surface goes flat, turns `calm`, and the phone gives one success tap. This is the only celebration in the app.

## Screens

```
HOME                          ADD EXPENSE (sheet)           GROUP
+------------------------+    +------------------------+    +------------------------+
| You'll get back        |    | Manali trip      [x]   |    | <  Manali trip         |
| ₹12,480                |    |                        |    | You owe                |
| ~~~~~~~~\_____         |    |        ₹1,200          |    | ₹3,265                 |
| ::::::::::::::~~~~~~~~ |    | What was it for?       |    | _______/~~~~~~~~~~~~~~ |
| :::::::::::::::::::::: |    | Paid by you            |    | :::::::::::::::::::::: |
|                        |    |  __   __   __   __     |    | Expenses   Balances    |
| Aarav    owes ₹5,200   |    | |::| |::| |::| |  |    |    | Today                  |
| Meera    owes ₹7,680   |    | |::| |::| |::| |::|    |    | Dinner at Johnson's    |
| Kabir  you owe ₹400    |    | You  Aar  Mee  Kab     |    | Aarav paid    ₹2,400   |
|                        |    |   1     2     3        |    | your share      ₹600   |
|                        |    |   4     5     6        |    |                        |
| Home  Groups  People   |    |   7     8     9        |    |                        |
|                  (+)   |    | [    Save expense    ] |    | [    Add expense     ] |
+------------------------+    +------------------------+    +------------------------+
```

1. **Welcome.** One screen, not a carousel. Liquid fills the lower half and reacts to tilt and touch. "Split it. Settle it." One button: "Continue with Google" (no real sign-in yet).
2. **Home.** The Level with your total, then people sorted by amount, biggest first. Dragging down stretches the liquid. Activity sits behind an icon at the top.
3. **Add expense.** Opens from anywhere. The amount is already focused and the last-used group is chosen. Typing an amount and Save is enough. Keypad includes + − × ÷. Payer, split method, date, category and note are one tap away, not on show. Split methods: Equal, Exact, Percent, Shares, Items.
4. **Groups.** Each row has a small still liquid mark in the group's hue and your balance. Create group: name, hue, people. Adding someone by name alone is the first option shown.
5. **Group.** Small Level in the header that collapses as you scroll. Two views: Expenses (by day) and Balances (who pays whom, each explaining itself when tapped).
6. **Expense.** Amount, who paid, each share, note, history of edits, edit and delete.
7. **Person.** Balance with them across all groups, shared history, settle button.
8. **Settle up.** Who pays whom, amount (editable for part payment), method: UPI, cash or other. Then hold to settle. Afterwards it shows "Waiting for Aarav to confirm".
9. **Activity.** What changed, by day.
10. **Profile and settings.** Name, UPI ID, default currency, "Reduce effects" switch, haptics switch, sign out.
11. **Design gallery.** Development builds only: every token and component in every state.

Every list screen also needs an empty, a loading and an error state.

## Words

Plain and short. Buttons say what happens: "Save expense", then the toast says "Expense saved". People who have not joined show "Not on Settl yet".

- Empty Home: "Nothing to settle. Add an expense and it shows up here."
- Error: say what happened and what to do. No apologies, no "Oops".
- Never shame anyone about a debt.

## Performance limits

- 60 frames a second on a budget Android phone, measured in a release build, not in Expo Go.
- At most one animating Skia canvas on screen. Group row marks are still images.
- No Skia canvas, shadow or animated glow inside list rows.
- "Reduce effects" turns off waves, tilt and grain. Turn it on by default when the phone reports low memory.
