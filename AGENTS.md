# Rubik's Battlefield — Agent Instructions

## Project

Rubik's Battlefield is a real-time 1v1 multiplayer
3D Rubik's Cube solving game.

The core experience is:

CREATE → INVITE → COUNTDOWN → SOLVE → WIN

No user accounts are required for the MVP.

## Important project principles

1. Read PROJECT_SPEC.md before making major architectural decisions.
2. Do not implement the entire project at once.
3. Work phase-by-phase.
4. Do not skip testing.
5. Do not rewrite working code unnecessarily.
6. Keep the Cube Engine independent from React.
7. Keep logical cube state separate from the Three.js rendering state.
8. The server must be authoritative for multiplayer game state.
9. Never trust client-reported solve results.
10. Never hardcode production URLs.
11. Never commit secrets.
12. Keep mobile performance in mind.

## Development order

1. Cube Engine
2. 3D Cube
3. Gesture System
4. Local Game
5. Multiplayer
6. Anti-Cheat / Validation
7. Polish
8. Testing
9. Production Preparation
10. Deployment

Do not jump ahead unless explicitly asked.

## Coding style

Prefer:

- TypeScript
- small modules
- clear responsibilities
- reusable components
- strong typing
- testable logic

Avoid:

- giant files
- duplicated logic
- unnecessary dependencies
- global mutable state
- unnecessary abstractions

## Agent behavior

Before a major implementation:

1. Inspect the existing code.
2. Explain the proposed approach.
3. Identify files that will change.
4. Implement incrementally.

After implementation:

1. Run relevant tests.
2. Run type checking.
3. Fix errors.
4. Report what changed.

Do not claim something works without testing it.

## Safety

Do not delete or rewrite large portions of the project without explaining why.

Do not install unnecessary dependencies.

Do not deploy anything to production without explicit approval.