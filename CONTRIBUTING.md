# Contributing to devforge-kit

Thank you for helping improve `devforge-kit`.

## Guidelines

1. Keep modules zero-dependency and browser-compatible wherever possible (avoid Node-only APIs inside `src/tools/`).
2. Write focused, pure functions with clear JSDoc comments and explicit error messages.
3. Add matching unit tests under `tests/` using `node:test` and `node:assert/strict`.
4. Follow Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
5. Run `npm test` before opening a pull request.
