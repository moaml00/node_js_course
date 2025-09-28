import stream from 'fs';
import path from 'path';
import { setDefaultHighWaterMark } from 'stream';
import  url  from 'url';

const __filename=url.fileURLToPath(import.meta.url); 
const __dirname=path.dirname(__filename);
const __bigfile=path.join(__dirname,'bigfile.txt');   



const readstream= stream.createReadStream("bigfile.txt",{
encoding:'utf-8',
highWaterMark:4000,
})

readstream.on('data',(chunk)=>{

    console.log("piece of file ",chunk.length);

    if(chunk.length===800)console.log('im the last chunk here ');
     

})
readstream.on("end",()=>{

    console.log("finsh ");

})

readstream.on("error", (err) => {
  console.error("Error:", err);
});
