// Run via npm so npm_execpath also works with Windows npm.cmd installations.
import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { promisify } from 'node:util';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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

  const analysis = run(['node_modules/abhyas-nest/examples/analytics.js']);
  assert.match(analysis, /Practice score 3\/12/);
  assert.match(analysis, /Review p04-current-09 due 2027-01-01/);
  assert.equal(analysis.match(/^\d{4}-\d{2}-\d{2} 30 min /gm)?.length, 7);
  console.log('Installed analytics example returned the expected review date and seven-day plan.');

  // Start the installed server with an in-memory profile store and a free loopback port.
  const installed = join(consumer, 'node_modules', pack.name);
  const { makeServer } = await import(pathToFileURL(join(installed, 'server.js')));
  const server = makeServer().listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const client = join(installed, 'examples', 'practice-client.js');
    const { stdout } = await promisify(execFile)(process.execPath, [client], {
      cwd: consumer, env: { ...process.env, PORT: String(server.address().port) }, timeout: 30_000
    });
    assert.equal(stdout, output + 'Retry Current electricity current\n');
    console.log('Installed HTTP client and SDK agree on the score, reviews and retry target.');
  } finally {
    await new Promise(resolve => server.close(resolve));
  }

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
