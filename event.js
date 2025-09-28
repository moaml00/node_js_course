import event from "events";
import { EventEmitter } from "events";
import http from "http";
import { readFile } from "fs/promises";
import url from "url";
import path from "path";
import { createReadStream } from "fs";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const __bigfile = path.join(__dirname, "bigfile.txt");

const server = http.createServer();

server.on("request",  (req, res) => {

const filestream= createReadStream(__bigfile,{
  encoding:'utf-8',
  highWaterMark:2000,
});

filestream.on('open',()=>{
  filestream.pipe(res);
})
filestream.on('error',(err)=>{
  res.end(err);
})
});

server.listen(5000, () => {
  console.log("severlisteneing to 5000... ");
});

function main() {
  const newevent = new EventEmitter();

  newevent.on("response", (name, age) => {
    console.log(`hello  ${name} your age is ${age}`);
  });

  const ev = (name, age) => newevent.emit("response", name, age);

  ev("ali", 22);
  ev("moaml", 21);
}
main();

// function doSomething(cb) {
//   console.log("Doing work...");
//   cb(); // run callback after finishing
// }

// doSomething(function()
// { console.log("Callback runs after work!")}
// );
