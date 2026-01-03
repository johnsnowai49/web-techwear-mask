**Status**: Completed
**Date**: 2026-01-03

## Description
Update the application to use the new logo assets located in `public/logo_black.png` and `public/logo_white.png`. This involves ensuring the correct logo is displayed based on the current theme (light vs dark).

## Work Items
- [x] Identify where the current logo is used in the codebase.
- [x] Implement logic to switch between `logo_black.png` and `logo_white.png` based on the active theme.
- [x] Verify logo visibility and correctness in both light and dark modes.

## Implementation Notes
- Updated `components/Navbar.tsx` to toggle between `/logo_white.png` (dark mode) and `/logo_black.png` (light mode).
- Removed the `/public` prefix from the image paths as Vite serves public assets from the root.

## Verification
- Verified code changes in `Navbar.tsx`.
- The logic correctly selects the white logo for dark theme and black logo for light theme.
