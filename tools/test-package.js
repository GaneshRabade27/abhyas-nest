// Run via npm so npm_execpath also works with Windows npm.cmd installations.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const consumer = mkdtempSync(join(tmpdir(), 'abhyas-consumer-'));
function run(args, cwd = consumer) {
  return execFileSync(process.execPath, args, { cwd, encoding: 'utf8' });
}
function npm(args, cwd) {
  return run([process.env.npm_execpath, ...args], cwd);
}
const install = ['install', '--ignore-scripts', '--no-audit', '--no-fund'];
try {
  const [pack] = JSON.parse(npm(['pack', '--json', '--ignore-scripts', '--pack-destination', consumer], root));
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  npm([...install, '--offline', './' + pack.filename]);
  for (const file of ['sdk.js', 'sdk.ts']) {
    copyFileSync(join(root, 'examples', file), join(consumer, file));
  }
  copyFileSync(join(root, 'tests/sdk-types.ts'), join(consumer, 'sdk-types.ts'));

  const output = run(['sdk.js']);
  assert.match(output, /^Current electricity 3\/12/);
  assert.deepEqual(output.match(/p04-current-\d+ \w+/g),
    ['p04-current-08 correct', 'p04-current-09 wrong', 'p04-current-10 skipped']);
  console.log(pack.filename, 'passed the clean JavaScript consumer.');

  // Keep the compiler out of the application and its runtime dependency graph.
  npm([...install, '--save-dev', 'typescript@5.9.3']);
  const tsc = ['node_modules/typescript/bin/tsc', '--strict', '--noUncheckedIndexedAccess',
    '--module', 'NodeNext', '--target', 'ES2022', '--pretty', 'false'];
  run([...tsc, '--noEmit', 'sdk-types.ts']);
  run([...tsc, '--outDir', 'compiled', 'sdk.ts']);
  assert.equal(run(['compiled/sdk.js']), output);
  console.log('Strict TypeScript passed. Both consumers produced identical reviews.');
} catch (error) {
  if (error.stdout) console.error(error.stdout);
  throw error;
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
