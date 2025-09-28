// test.mjs (or package.json has "type":"module")
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import os from 'os';
import gettext from './readfile';

const __filename = fileURLToPath(import.meta.url);
console.log(__filename)  ;
const __dirname  = path.dirname(__filename);
console.log(__dirname)  ;

const timeHours = (os.uptime() / 3600).toFixed(2);
console.log(timeHours);
console.log(path.sep);

const readmePath = path.join(__dirname, 'README.md');
const hiPath     = path.join(__dirname, 'hi.txt');

async function readAndWrite() {
  const [first, second] = await Promise.all([
    readFile(readmePath, 'utf8'),
    readFile(hiPath, 'utf8'),
  ]
);

  await writeFile(
    path.join(__dirname, 'combination.txt') `hi im the readmefile ${first}, and im the hi file ${second}`);

  console.log('done');
}


  console.log("HI");
readAndWrite().catch(console.error);

 