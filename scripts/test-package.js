#!/usr/bin/env node
/**
 * Packs the package, installs the tarball into a throwaway project outside the
 * repo, and loads it once with require() and once with import, including a
 * type check of the ESM entry. Run it after `npm run build`.
 */
'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'snapple-facts-pack-'));

/**
 * Runs a command and returns its output, failing loudly with the output shown.
 * @param {string} command - The program to run.
 * @param {string[]} args - Its arguments.
 * @param {string} cwd - The folder to run it in.
 * @returns {string} Standard output.
 */
const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

try {
  const tarballName = run('npm', ['pack', '--pack-destination', workDir, '--silent'], repoRoot)
    .trim()
    .split('\n')
    .pop();
  const projectDir = path.join(workDir, 'consumer');
  fs.mkdirSync(projectDir);
  fs.writeFileSync(path.join(projectDir, 'package.json'), JSON.stringify({ name: 'consumer', private: true }));
  run('npm', ['install', '--silent', '--no-audit', '--no-fund', path.join(workDir, tarballName)], projectDir);

  const cjs = run(
    'node',
    [
      '-e',
      "const m=require('snapple-facts');const S=m.default;console.log(new S().randomFact().number>0 && m.searchFacts('goldfish').length>0)",
    ],
    projectDir
  ).trim();
  const esm = run(
    'node',
    [
      '--input-type=module',
      '-e',
      "import S, {randomFact, searchFacts} from 'snapple-facts';console.log(new S().randomFact().number>0 && randomFact().number>0 && searchFacts('goldfish').length>0)",
    ],
    projectDir
  ).trim();
  if (cjs !== 'true') throw new Error(`require() check failed: ${cjs}`);
  if (esm !== 'true') throw new Error(`import check failed: ${esm}`);

  fs.writeFileSync(
    path.join(projectDir, 'types.mts'),
    "import S, { randomFact, type SnappleFact } from 'snapple-facts';\nconst f: SnappleFact = new S().randomFact();\nconst g: SnappleFact = randomFact();\nconsole.log(f.number + g.number);\n"
  );
  fs.writeFileSync(
    path.join(projectDir, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        module: 'node16',
        moduleResolution: 'node16',
        strict: true,
        noEmit: true,
        skipLibCheck: false,
        types: [],
      },
      files: ['types.mts'],
    })
  );
  run('node', [path.join(repoRoot, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', projectDir], projectDir);

  console.log('package check passed: require, import and ESM types all load from the packed tarball');
} finally {
  // Only ever delete the folder this script created.
  if (path.basename(workDir).startsWith('snapple-facts-pack-') && path.dirname(workDir) === os.tmpdir()) {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}
