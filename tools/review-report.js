import pkg from '../package.json' with {type:'json'};
import {readFileSync} from 'node:fs';
import {audit} from './verify-practice.js';

import {reviewMaths} from './verify-maths.js';

import {reviewBiology} from './verify-biology.js';
const biologyOnly=process.argv.includes('--biology');
const mathsOnly=process.argv.includes('--maths');
const entries=biologyOnly?reviewBiology().map(({q,t,method,evidence})=>({
  id:q.id,subject:q.subject,branch:t.branch,topic:q.topic,level:q.difficulty,paths:['','',t.chapter+(t.lectures.length?' · '+t.branch+' lectures '+t.lectures.join(', '):'')],
  mode:method,evidence,change:t.scope,note:'',prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
})):mathsOnly?reviewMaths().map(({q,jee,advanced,kind,method,evidence,expected})=>({
  id:q.id,subject:q.subject,topic:q.topic,level:q.difficulty,paths:[jee,advanced],
  mode:method,evidence:evidence.split('. Check:')[0]+' · Confirmed answer '+expected,
  change:kind,note:'',prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
})):audit().map(({q,paths,mode,evidence,change,old,note})=>({
  id:q.id,subject:q.subject,topic:q.topic,level:q.difficulty,paths,mode,evidence,change,old,note,
  prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
}));
const shell=readFileSync(new URL('../web/review.html',import.meta.url),'utf8');
process.stdout.write(shell.replace('__VERSION__',pkg.version).replace('__REVIEW_DATA__',()=>JSON.stringify(entries).replaceAll('<','\\u003c')));
