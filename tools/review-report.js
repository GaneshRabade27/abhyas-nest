import {readFileSync} from 'node:fs';
import {audit} from './verify-practice.js';

import {reviewMaths} from './verify-maths.js';

const mathsOnly=process.argv.includes('--maths');
const entries=mathsOnly?reviewMaths().map(({q,jee,advanced,kind,method,evidence,expected})=>({
  id:q.id,subject:q.subject,topic:q.topic,level:q.difficulty,paths:[jee,advanced],
  mode:method,evidence:evidence.split('. Check:')[0]+' · Confirmed answer '+expected,
  change:kind,note:'',prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
})):audit().map(({q,paths,mode,evidence,change,old,note})=>({
  id:q.id,subject:q.subject,topic:q.topic,level:q.difficulty,paths,mode,evidence,change,old,note,
  prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
}));
const shell=readFileSync(new URL('../web/review.html',import.meta.url),'utf8');
process.stdout.write(shell.replace('__REVIEW_DATA__',()=>JSON.stringify(entries).replaceAll('<','\\u003c')));
