**Status**: Completed
**Date**: 2026-01-03

## Description
Remove the existing standard dark/light mode toggle button and replace it with a custom, animated button using `anime.js`. The design should align with the techwear/cyberpunk aesthetic of the site.

## Work Items
- [x] Install `animejs` and `@types/animejs`.
- [x] Remove the old theme toggle button from `src/components/Navbar.tsx`.
- [x] Create a new UI component (or inline code) for the animated toggle.
- [x] Implement `anime.js` animation for the toggle state (e.g., transition between sun/moon or data/glitch effect).
- [x] Ensure the toggle functionality (state update) is preserved and synced with the animation.

## Implementation Notes
- Created `src/components/ThemeToggle.tsx` containing the SVG and animation logic.
- Used `animejs/lib/anime.es.js` for proper ES module import.
- Integrated `ThemeToggle` into `Navbar.tsx`.

## Verification
- Button triggers theme change.
- Animation plays smoothly on click.
- Correct state is reflected (e.g., if dark mode is active, the button shows the "dark" state).
