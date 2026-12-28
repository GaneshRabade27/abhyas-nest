import data from '../data/syllabus.json' with {type:'json'};
import {buildCourses} from './syllabus.js';
export const courses = buildCourses(data);
