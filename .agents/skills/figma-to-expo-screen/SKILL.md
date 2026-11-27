---
name: figma-to-expo-screen
description: Use when building or changing a mobile screen or component in React Native/Expo from a Figma frame. Use when the user shares a Figma link or names a screen from the PRD screen inventory. Not for backend or rules work.
---

# figma-to-expo-screen

## Read first
- `docs/PRD.md` §5 Design and content principles, §7 Flows, §8 Screen inventory, §19 Brand and design.
- `AGENTS.md` for folder structure and conventions.

## Rules
- Figma is **read-only**. Never write to the Figma file.
- Figma output is a reference to adapt, not code to paste.
- Only the screens in PRD §8 get built. A frame not in §8 = ask first.

## Steps
1. Get the fileKey and nodeId from the link. Read the frame with the Figma MCP (design context, screenshot, variables).
2. Get the tokens (colour, type, spacing, radius) from the Figma variables. Map each to the existing theme in `apps/mobile`. If a token is missing in code, add it to the theme file once; never hardcode hex values or pixel sizes in a screen.
3. Search the existing components first. Reuse before creating. New shared component only if used on 2+ screens.
4. Build the screen with flexible layout (flex, percentages, safe-area insets). No fixed widths taken from the Figma frame.
5. Build every state: loading, empty, error, offline, success. If Figma lacks a state, build the simplest one from the tokens and list it in the report as "state not designed".
6. All visible text goes through i18n keys (load `content-and-i18n`).
7. Add accessibility labels and roles to every touchable and image.
8. Hand over to `ui-verification` before saying done.

## Checks
- Zero hardcoded colours, font sizes, or user-facing strings in the screen file.
- Every touchable has an accessibility label.
- Screen matches the Figma screenshot at the reference width; differences listed.

## Stop and ask
- Figma and PRD disagree on a flow.
- A needed token or component does not exist in the design system.
- The design needs a gesture or animation the PRD does not mention.
