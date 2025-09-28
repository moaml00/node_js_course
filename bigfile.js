import { appendFile } from 'fs/promises';
import path from 'path';
import  url from 'url';

const __filename=url.fileURLToPath(import.meta.url); 
const __dirname=path.dirname(__filename);
const __bigfile=path.join(__dirname,'bigfile.txt');   
const sleep = (ms)=> new Promise( (resolve)=> setTimeout(resolve,ms));

let i=0;
const writebigtext =async(p,txt)=>{
 
    for( i;i<10;i++){
   console.log(`on the ${i}`);
       await appendFile(p,txt+'\n');
       
       await sleep(500);

    console.log(`we finshed the ${i}`);
    }
}


const write = async()=>{

try{
 await writebigtext(__bigfile,'hello word');
}
catch(error){
console.log(error);
}

}




write();

const interval= setInterval(() => {

console.log(`js is free to do while ${i} is writing  `);

i===10?clearInterval(interval):null

}, 1000);

