# Repository Guidelines

This repository is a TypeScript library for generating test data with the Mother Object pattern. Keep changes focused, preserve the public exports, and use the checks below before opening a pull request.

## Project Structure

- `src/` contains library code. `src/primitives/` provides typed value Mothers, `src/helpers/` holds shared helpers, and `src/mother/` contains the core Mother API.
- `src/index.ts` is the public package entry point. Export new public APIs there through the relevant index files.
- `__tests__/` mirrors the source areas and contains Jest tests. `dist/` is generated build output; do not edit it by hand.

## Build, Test, and Development

- `npm run build` compiles TypeScript into `dist/`.
- `npm run check-types` checks types without emitting files.
- `npm run test:unit` runs the Jest unit tests; `npm run test:watch` runs them in watch mode.
- `npm run test:coverage` runs tests with coverage reporting.
- `npm run lint` checks `src/` with ESLint. `npm run format` formats source files with Prettier.
- `npm run build:ci` runs the build and declaration bundling used before publishing.

## Coding Style and Naming

Use TypeScript, strict typing, single quotes, semicolons, and a 100-character Prettier print width. Follow existing naming: `PascalCase` for Mother classes (for example, `EmailMother`), `camelCase` for methods and variables, and kebab-case filenames such as `email-mother.ts`. Keep each primitive's implementation and exports in the matching `src/primitives/` files.

## Testing

Use Jest tests named `*.test.ts` or `*.spec.ts`, grouped under `__tests__/` by source area. Cover normal values and meaningful boundary or option cases. Run `npm run test:unit` and `npm run check-types` for changes; add coverage when changing behavior. No repository-wide coverage threshold is configured.

## Commits and Pull Requests

Commit messages are checked with Commitlint using Conventional Commits. Use types such as `feat`, `fix`, `refactor`, `test`, `docs`, and `chore`; for example, `fix: handle empty RUT input`. Pull requests should explain the change and its user-facing impact, list relevant tests and checks, and link an issue when applicable. Include examples for public API changes.
