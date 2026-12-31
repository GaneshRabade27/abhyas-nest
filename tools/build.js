import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {courses} from '../core/catalog.js';
import {makeBiologyBank} from '../core/biology.js';
import {makeMathsBank} from '../core/maths.js';
import {makePhysicsBank} from '../core/physics.js';
import {makeChemistryBank,combineDrafts} from '../core/chemistry.js';
export const physics = makePhysicsBank(courses);
export const chemistry = makeChemistryBank(courses);
export const maths = makeMathsBank(courses);
export const biology = makeBiologyBank(courses);
export const drafts = combineDrafts(physics,chemistry,maths,biology);
import { validatePack } from '../core/index.js';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
export const starter = JSON.parse(read('data/questions.json'));
validatePack(starter);

// Both offline files use the same generators, without a runtime module loader.
const practiceSources = [
  'core/physics-models.js', 'core/physics-concepts.js', 'core/physics.js',
  'core/chemistry-data.js', 'core/chemistry.js', 'core/maths-data.js', 'core/maths.js',
  'core/biology-data.js', 'core/biology-cases.js', 'core/biology.js',
  'core/practice.js', 'core/subtopics.js', 'core/syllabus.js'
];
function inlineModules(files) {
  return files.map(file => read(file)
    // Embed the catalog's JSON imports so file:// needs no network or module loader.
    .replace(/^import (\w+) from '\.\.\/(data\/[\w-]+\.json)' with .*;$/gm,
      (_, name, path) => 'const ' + name + '=' + JSON.stringify(JSON.parse(read(path))).replaceAll('<', '\\u003c') + ';')
    .replace(/^import .*?;$/gm, '').replace(/^export /gm, '')
  ).join('\n');
}

export function buildSdkExample() {
  const source = inlineModules(['core/index.js', ...practiceSources, 'core/catalog.js', 'core/sdk.js']);
  const example = read('examples/sdk-browser.html').replace(
    "import { createPractice } from '../core/sdk.js';",
    () => 'const createPractice = (() => {\n' + source + '\nreturn createPractice;\n})();'
  );
  return example + '<!-- ' + read('LICENSE').replaceAll('--', '- -') + ' -->\n';
}

export function build(withApi = false) {
  const fonts = ['400Regular', '700Bold'].map(w => '@font-face{font-family:DM;src:url(data:font/ttf;base64,' + readFileSync(new URL('web/assets/' + w + '.ttf', root)).toString('base64') + ') format("truetype");font-weight:' + w.slice(0, 3) + ';font-display:swap}').join('');
  const config = {
    withApi,
    version: 'v'+JSON.parse(read('package.json')).version,
    subtopics: JSON.parse(read('data/subtopics.json')),
    neet: JSON.parse(read('data/neet.json')),
    syllabus: JSON.parse(read('data/syllabus.json')),
    starter,
    sample: read('examples/mock.csv'),
    extra: JSON.parse(read('examples/teacher-pack.json')),
    icons: JSON.parse(read('web/icons.json')),
    art: read('web/peak.svg')
  };
  const js = 'const CONFIG=' + JSON.stringify(config).replaceAll('<', '\\u003c') + ';\n' + inlineModules(['core/index.js', 'core/previous-editions.js', ...practiceSources, 'core/planner.js']) + '\n' + read('web/map.js') + '\n' + read('web/plan.js') + '\n' + read('web/app.js');
  const notice = ['LICENSE', 'vendor/DM-Sans-OFL.txt', 'vendor/Lucide-LICENSE.txt'].map(read).join('\n');
  return read('web/index.html').replace('__CSS__', () => fonts + read('web/style.css') + read('web/map.css') + read('web/plan.css')).replace('__APP__', () => js).replace('__NOTICES__', () => notice.replaceAll('--', '- -'));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(new URL('dist/', root), {
    recursive: true
  });
  writeFileSync(new URL('dist/index.html', root), build());
  writeFileSync(new URL('dist/sdk-example.html', root), buildSdkExample());
  console.log('Built dist/index.html and dist/sdk-example.html for offline use.');
}
