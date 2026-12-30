import neet from '../data/neet.json' with {type:'json'};
import data from '../data/syllabus.json' with {type:'json'};
import {buildCourses} from './syllabus.js';
import subtopics from '../data/subtopics.json' with {type:'json'};
import {attachSubtopics} from './subtopics.js';
export const courses = attachSubtopics(buildCourses(data),subtopics,neet);
