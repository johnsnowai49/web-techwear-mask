**Status**: Completed
**Date**: 2026-01-03

## Description
Install a React icon library (`lucide-react`) and replace all instances of the plain text `arrow_forward` Material Symbol with a proper SVG component from the library.

## Work Items
- [x] Install `lucide-react`.
- [x] Search for all occurrences of `arrow_forward` in the codebase.
- [x] Replace usage of Material Symbols `arrow_forward` with `<ArrowRight />` (or similar) from `lucide-react`.
- [x] Ensure styling matches the existing design (colors, sizing).

## Implementation Notes
- Replaced `arrow_forward` in `src/components/Footer.tsx`.
- Used `lucide-react`'s `ArrowRight` component with `size={18}`.

## Verification
- Verified build is successful.
- Icon should now be an SVG.
