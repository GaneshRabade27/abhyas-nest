import {readFileSync} from 'node:fs';
import {audit} from './verify-practice.js';

const entries=audit().map(({q,paths,mode,evidence,change,old,note})=>({
  id:q.id,subject:q.subject,topic:q.topic,level:q.difficulty,paths,mode,evidence,change,old,note,
  prompt:q.prompt,options:q.options,key:q.key,solution:q.solution
}));
const shell=readFileSync(new URL('../web/review.html',import.meta.url),'utf8');
process.stdout.write(shell.replace('__REVIEW_DATA__',()=>JSON.stringify(entries).replaceAll('<','\\u003c')));
