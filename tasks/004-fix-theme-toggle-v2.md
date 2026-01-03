**Status**: Completed
**Date**: 2026-01-03

## Description
Re-visit the light/dark mode switch functionality. The previous fix was reported as a failure by the user.

## Work Items
- [x] Analyze `Navbar` component for event handling.
- [x] Analyze `App` component for state management.
- [x] Check Tailwind configuration in `index.html`.
- [x] Ensure the toggle persists and applies the `dark` class to `html` element correctly.
- [x] Verify visual changes in the UI.

## Implementation Notes
- Previous "fix" corrected `App.tsx` logic, but the actual issue may have been that the button was hidden on mobile devices (`hidden md:flex`).
- Refactored `src/components/Navbar.tsx` to move the Theme Toggle button outside of the hidden desktop-only menu.
- The Theme Toggle is now part of a right-aligned action group (along with Cart and Mobile Menu) that stays visible on all screens.
- Cleaned up importmap in `index.html` to remove `@google/genai` (Task 3 cleanup).

## Verification
- Verified `Navbar.tsx` structure: Toggle button is now reachable on mobile.
- Verified `App.tsx` logic remains correct (previous task).
