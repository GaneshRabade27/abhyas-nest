import {upgradeNeet} from "./core/subtopics.js";
import { validatePlanner, weeklyPlan, mistakeReport } from './core/planner.js';
import { courses } from './core/catalog.js';
import { studyPath, validateProgress } from './core/syllabus.js';
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build, starter, physics, chemistry, maths, biology, drafts } from './tools/build.js';
import { grade, summarize, analyzeMock, newState, validateState, check } from './core/index.js';
import { PracticeLookupError } from './core/practice-data.js';
import { practiceRequest } from './server/practice.js';
import { readJson, RequestError } from './server/request.js';

// Loopback only. A browser cookie separates profiles on the local machine.
export function makeServer(filename = ':memory:') {
  const db = new DatabaseSync(filename),
    html = build(true);
  db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS profiles(id TEXT PRIMARY KEY, revision INTEGER NOT NULL, data TEXT NOT NULL)');
  const get = db.prepare('SELECT revision,data FROM profiles WHERE id=?');
  const add = db.prepare('INSERT INTO profiles VALUES(?,0,?)');
  const save = db.prepare('UPDATE profiles SET revision=revision+1,data=? WHERE id=? AND revision=?');
  const server = createServer(async (req, res) => {
    const send = (code, val, html = false) => {
      res.writeHead(code, {
        'Content-Type': html ? 'text/html; charset=utf-8' : 'application/json; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
      });
      res.end(html ? val : JSON.stringify(val));
    };
    const host = req.headers.host;
    try {
      const port = server.address().port;
      if (!['127.0.0.1:' + port, 'localhost:' + port].includes(host) || req.headers.origin && req.headers.origin !== 'http://' + host || req.headers['sec-fetch-site'] === 'cross-site') return send(403, {
        error: 'Use the local app origin.'
      });
      const route = req.method + ' ' + req.url;
      if (route === 'GET /') return send(200, html, true);
      if (/^\/api\/v1\/practice(?:[/?]|$)/.test(req.url)) {
        return send(200, await practiceRequest(req));
      }
      const practicePath=/^GET \/api\/v1\/(physics|chemistry|maths|mathematics|biology)\/(jee|advanced|neet)\/([a-z0-9-]+)$/.exec(route);
      if (practicePath) {
        const [,subject,exam,id]=practicePath;
        const set=({physics,chemistry,maths,biology,mathematics:maths})[subject].index.get(id);
        if (!set?.paths[exam]) return send(404,{error:'Unknown practice target for this exam.'});
        return send(200,{exam,id,...set.paths[exam],questions:set.questions.map(q=>({...q,topic:q.paths[exam].title}))});
      }
      if (route === 'GET /api/v1/bank') return send(200, starter);
      if (route.startsWith('GET /api/v1/syllabus/')) {
        const [, , , , exam, action, id, ...extra] = req.url.split('/');
        if (!Object.hasOwn(courses, exam) || extra.length) return send(404, {error:'Unknown exam or route.'});
        const course=courses[exam];
        if (action===undefined) return send(200,course);
        if (action==='path' && course.nodes.some(n=>n.id===id)) return send(200,{exam, path:studyPath(course,id)});
        return send(404,{error:'Unknown topic or route.'});
      }
      if (route === 'GET /health') return send(200, {
        ok: true
      });
      const planRoute = /^GET \/api\/v1\/planner\/(jee|advanced|neet)$/.exec(route);
      if (!planRoute && !['GET /api/v1/state', 'PUT /api/v1/state', 'POST /api/v1/analyze', 'POST /api/v1/grade'].includes(route)) return send(404, {
        error: 'Unknown route'
      });
      let id = (req.headers.cookie || '').match(/(?:^|;\s*)nest=([a-f0-9-]{36})(?:;|$)/)?.[1];
      let row = id && get.get(id);
      if (planRoute) {
        if (!row) return send(401, {error:'Open a profile first.'});
        const state = upgradeNeet(JSON.parse(row.data), courses.neet);
        const course = courses[planRoute[1]];
        const now = Date.now();
        return send(200,{plan:weeklyPlan(state,course,now), report:mistakeReport(state,course,now)});
      }
      if (route === 'GET /api/v1/state') {
        if (!row) {
          id = randomUUID();
          add.run(id, JSON.stringify(newState()));
          row = get.get(id);
          res.setHeader('Set-Cookie', 'nest=' + id + '; Path=/; Max-Age=31536000; HttpOnly; SameSite=Strict');
        }
        return send(200, {
          revision: row.revision,
          state: upgradeNeet(JSON.parse(row.data), courses.neet)
        });
      }
      const body = await readJson(req);
      if (route === 'POST /api/v1/analyze') return send(200, analyzeMock(body.csv, body.exam));
      if (route === 'POST /api/v1/grade') {
        const bank = row ? validateState(JSON.parse(row.data), starter.questions, drafts) : starter.questions;
        const items = grade(bank, body.exam, body.answers, drafts);
        return send(200, {
          items,
          summary: summarize(items)
        });
      }
      if (!row) return send(401, {
        error: 'Reload to open your local profile.'
      });
      check(Number.isSafeInteger(body.revision), 'Include revision.');
      validateState(body.state, starter.questions, drafts);
      upgradeNeet(body.state, courses.neet);
      validateProgress(body.state, courses);
      validatePlanner(body.state, courses);
      if (!save.run(JSON.stringify(body.state), id, body.revision).changes) return send(409, {
        error: 'Another tab saved changes. Reload before continuing.'
      });
      send(200, {
        revision: body.revision + 1
      });
    } catch (e) {
      if (e instanceof RequestError) {
        if (e.allow) res.setHeader('Allow', e.allow);
        return send(e.status, { error: e.message });
      }
      if (e instanceof PracticeLookupError) return send(404, { error: e.message });
      send(400, {
        error: e instanceof SyntaxError ? 'Invalid JSON.' : e.message
      });
    }
  });
  server.on('close', () => db.close());
  return server;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync('var', {
    recursive: true
  });
  const server = makeServer('var/nest.sqlite');
  server.listen(Number(process.env.PORT || 3847), '127.0.0.1', () => console.log('Open http://127.0.0.1:' + server.address().port));
}
