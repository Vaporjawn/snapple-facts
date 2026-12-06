# Contributing to Snapple Facts

Thanks for helping. Bug reports, new facts, fixes and features are all welcome.

## Setup

```bash
git clone https://github.com/Vaporjawn/snapple-facts.git
cd snapple-facts
npm install
```

Node 18.18 or newer is required.

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm start` | Runs `src/index.ts` with ts-node |
| `npm run build` | Compiles to `dist/` (CommonJS) and writes the ESM wrapper `dist/index.mjs` |
| `npm test` | Runs the jest tests |
| `npm run test:coverage` | Runs the tests with coverage; the build fails below 90% lines, functions and statements |
| `npm run test:package` | Packs the package, installs the tarball into a temp project and loads it with `require` and `import` (run `npm run build` first) |
| `npm run lint` | ESLint |
| `npm run check` | Install, build, format, lint and coverage in one go |

## Where things live

- `src/snappleFacts.ts` holds every fact. Fact `number`s are public identifiers (used by `getFactByNumber` and by site links like `#fact-123`), so **never renumber a fact**. Gaps in the numbering are expected.
- `src/functions/<name>/<name>.ts` is one function per file, with its tests in `src/functions/<name>/tests/`.
- `src/tests/` holds tests of the public API and `data-integrity.test.ts`, which checks the facts for duplicates, broken characters and bad numbers.
- `site/` is the GitHub Pages website. `scripts/generate-site-data.js` builds its data from the compiled package, so the site never keeps its own copy of the facts.
- Compiled output (`dist/`, `src/**/*.js`) is not committed.

## Adding a fact

1. Add an entry at the end of `src/snappleFacts.ts` with the next unused `number`.
2. Use plain ASCII punctuation (`'` and `"`), and no trailing spaces.
3. Run `npm test`. The data-integrity tests fail on duplicate text, duplicate numbers and corrupted characters.

## Pull requests

- Keep each pull request to one change, and say why it is needed.
- Add or update tests for any behavior change.
- Run `npm run check` before opening it.
- Add a line to `CHANGELOG.md` under the next version.
