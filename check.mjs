import {statSync} from 'node:fs';
import {budget} from './src/index.mjs';
const [limit,...files]=process.argv.slice(2);
if(!files.length)throw Error('Provide at least one font file');
const result=budget(files.map(f=>statSync(f).size),Number(limit));
console.log(result);
if(!result.pass)process.exitCode=1;
