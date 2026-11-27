---
name: ui-verification
description: Use after building or changing any screen, before saying "done". Checks the screen on small and large phones, large text, keyboard, safe areas and touch targets, then runs the Maestro flow. Use when the user asks "does it work on small phones" or "is it responsive".
---

# ui-verification

## Read first
- `docs/PRD.md` §10 Non-functional requirements (performance, offline, accessibility) and §15 Definition of done.
- `AGENTS.md` for the `verify` command and where Maestro flows live.

## Responsive defaults (PROPOSED, not yet in the PRD)
Phones only, portrait only. Test widths 320, 360, 390, 430 pt. Tablets run the phone layout. Text scaling up to 200%. Touch targets at least 44 pt (iOS) and 48 dp (Android). If the PRD later states different numbers, the PRD wins; update this list.

## Steps
1. Run the screen at each width above (simulator or emulator). Capture a screenshot for each.
2. Set system font size to the largest setting, then to 200% on Android. Check no text is clipped, overlapped, or pushed off screen.
3. Open the keyboard on any screen with an input. The focused field and the main button must stay visible.
4. Check safe areas: notch, home indicator, Android gesture bar and status bar.
5. Check touch targets and spacing between adjacent buttons.
6. Check the states: loading, empty, error, offline.
7. Write or update the Maestro flow for the screen's main path and run it.
8. Run the `verify` command from AGENTS.md.

## Report format
A table: check, width or setting, pass/fail, screenshot path. Fails are fixed or listed as open issues. Never report "looks fine" without the table.

## Stop and ask
- A fix needs a layout that differs from Figma.
- The screen fails at 320 pt and cannot be fixed without removing content.
- You have not tested on a real device: say so; do not claim it.
