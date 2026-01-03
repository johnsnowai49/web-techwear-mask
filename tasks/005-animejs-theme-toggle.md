# Task: Replace Theme Toggle with Anime.js Implementation
**Status**: Draft
**Date**: 2026-01-03

## Description
Remove the existing standard dark/light mode toggle button and replace it with a custom, animated button using `anime.js`. The design should align with the techwear/cyberpunk aesthetic of the site.

## Work Items
- [ ] Install `animejs` and `@types/animejs`.
- [ ] Remove the old theme toggle button from `src/components/Navbar.tsx`.
- [ ] Create a new UI component (or inline code) for the animated toggle.
- [ ] Implement `anime.js` animation for the toggle state (e.g., transition between sun/moon or data/glitch effect).
- [ ] Ensure the toggle functionality (state update) is preserved and synced with the animation.

## Implementation Notes
- Will use `useRef` to target the button elements for `anime.js`.
- Design concept: A mechanical or digital switch that animates on click.

## Verification
- Button triggers theme change.
- Animation plays smoothly on click.
- Correct state is reflected (e.g., if dark mode is active, the button shows the "dark" state).
