# Changelog

## 4.2.0

### Added

- `searchFacts(query, { limit })`: case-insensitive text search, or exact fact number, matching the website's search.
- `randomFacts(count)`: several distinct random facts.
- ESM entry point (`dist/index.mjs`) with matching type declarations, so `import` works in ES module projects.
- Data-integrity tests, public API tests and a 90% coverage threshold.
- `CONTRIBUTING.md` and this changelog.

### Fixed

- `getFactByNumber` threw `Invalid number` for fact numbers above the number of facts (for example 1504 existed but could not be fetched). It now matches on `number`, returns `undefined` for numbers with no fact, and throws only for values that are not positive integers.
- 42 facts contained corrupted characters (for example `Caf�` and `don�t`); the original punctuation is restored.
- 6 duplicate facts removed (numbers 468, 840, 982, 1369, 1382 and 1440; the lower-numbered copy stays). No other fact was renumbered.
- `getFacts()` returned the internal array, so one caller could change the facts for everyone. It now returns a copy, and the facts are frozen.
- The `package.json` `import` export pointed at a file that did not exist.

### Changed

- `ts-node` moved to `devDependencies`; it is no longer installed with the package.
- The package no longer ships test files, and compiled `.js` files and `dist/` are no longer tracked in git.
- Fact objects and `SnappleFact` fields are `readonly`.

## 4.1.1

- Dependency and tooling updates.
