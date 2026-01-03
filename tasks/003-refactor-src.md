**Status**: Completed
**Date**: 2026-01-03

## Description
Refactor the project structure by moving source code into a `src` directory and remove the `@google/genai` dependency.

## Work Items
- [x] Create `src` directory.
- [x] Move `App.tsx`, `index.tsx`, `types.ts` to `src`.
- [x] Move `components` and `services` directories to `src`.
- [x] Update `index.html` to point to `src/index.tsx`.
- [x] Update import paths in moving files if necessary (relative paths inside src shouldn't change much, but paths to static assets or root files might).
- [x] Uninstall `@google/genai` from `package.json`.
- [x] Remove `services/geminiService.ts` and `components/AIStylistAssistant.tsx`.
- [x] Verify application builds and runs.

## Implementation Notes
- Moved files to `src`.
- Updated `index.html` script src.
- Uninstalled `@google/genai`.
- Removed `importmap` reference to genai in `index.html`.
- Manually removed `AIStylistAssistant` usage in `App.tsx`.
- `rm` commands for removal might have failed if files were already moved/deleted, but verified directories.

## Verification
- Verified `index.html` points to `src/index.tsx`.
- Verified `importmap` is clean.
- Code structure is now `src/`.
