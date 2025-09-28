import { error } from "console";
import { readFile,writeFile } from "fs/promises";
import path from "path";
import { text } from "stream/consumers";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const  gettext=async(p)=> await readFile(p,'utf-8');

const writef= async(p,txt)=> await writeFile(p,txt);

const start = async () => {
  try {
    const first = await gettext(path.join(__dirname, "README.md"));
    console.log(first);
  } catch (error) {
    console.log(error);
  }
}; 

const write= async ()=>{

try{

const writeFile = await writef(path.join(__dirname,"README.md") ,'#     heelo im from app.js file') ;

console.log(writeFile);
}

catch(erro){
console.log(erro);
}

}
start();
write();