# Task: Refactor Codebase and Remove GenAI
**Status**: Draft
**Date**: 2026-01-03

## Description
Refactor the project structure by moving source code into a `src` directory and remove the `@google/genai` dependency.

## Work Items
- [ ] Create `src` directory.
- [ ] Move `App.tsx`, `index.tsx`, `types.ts` to `src`.
- [ ] Move `components` and `services` directories to `src`.
- [ ] Update `index.html` to point to `src/index.tsx`.
- [ ] Update import paths in moving files if necessary (relative paths inside src shouldn't change much, but paths to static assets or root files might).
- [ ] Uninstall `@google/genai` from `package.json`.
- [ ] Remove `services/geminiService.ts` and `components/AIStylistAssistant.tsx` if they are the only users of GenAI and are no longer needed.
- [ ] Verify application builds and runs.

## Implementation Notes
- User manually removed `AIStylistAssistant` from `App.tsx`.

## Verification
- Build project.
- Check file structure.
- Verify no GenAI errors.
