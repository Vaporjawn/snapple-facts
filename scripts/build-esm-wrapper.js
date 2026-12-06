#!/usr/bin/env node
/**
 * Writes the ESM entry point (dist/index.mjs) and its type declarations
 * (dist/index.d.mts) after `tsc` has built the CommonJS output.
 *
 * The package stays CommonJS; the .mjs file is a thin wrapper that re-exports
 * the CommonJS module so `import SnappleFacts from 'snapple-facts'` works in
 * ESM projects as well as `require('snapple-facts')` in CommonJS ones.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const cjsEntry = path.join(distDir, 'index.js');

if (!fs.existsSync(cjsEntry)) {
  console.error(`Could not find ${cjsEntry}. Run "tsc" first.`);
  process.exit(1);
}

const namedExports = [
  'snappleFactsInstance',
  'getFacts',
  'listFacts',
  'getFactByNumber',
  'randomFact',
  'randomFacts',
  'searchFacts',
];

const mjs = `import cjs from './index.js';

export default cjs.default;
export const { ${namedExports.join(', ')} } = cjs;
`;

// Under Node's ESM rules a CommonJS module is imported as one default object (module.exports).
const dmts = `import cjs from './index.js';

declare const SnappleFacts: typeof cjs.default;
type SnappleFacts = InstanceType<typeof cjs.default>;
export default SnappleFacts;
${namedExports.map(name => `export declare const ${name}: typeof cjs.${name};`).join('\n')}
export type { SnappleFact } from './interfaces/snappleFact.js';
`;

fs.writeFileSync(path.join(distDir, 'index.mjs'), mjs, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.d.mts'), dmts, 'utf8');
console.log('Wrote dist/index.mjs and dist/index.d.mts');
