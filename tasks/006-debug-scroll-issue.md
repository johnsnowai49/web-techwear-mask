# Task: Debug Theme Toggle Issue
**Status**: In Progress
**Date**: 2026-01-03

## Description
Investigate why scrolling to the top in light mode automatically switches the theme to dark mode (or toggles it).

## Work Items
- [ ] Add console logs to `App.tsx` -> `toggleTheme` to see when it's called and by whom (trace).
- [ ] Add console logs to `ThemeToggle.tsx` -> `handleClick` and `useEffect`.
- [ ] Verify if `ThemeToggle` is unmounting/remounting on scroll (using mount/unmount logs).
- [ ] Check if `animate` calls are causing errors or side effects.
- [ ] Once identified, fix the root cause.
- [ ] Remove debug logs.

## Implementation Notes
- Use `console.trace()` in `toggleTheme`.

## Verification
- Reproduce the issue with logs visible in console.
