import http from 'http';
import lodash from  "lodash";

const sever=http.createServer((req,res)=>{

if(req.url==='/'){
    res.end('home page ');
}
if(req.url==='/about'){
   res.end('about page');
}

res.end(`<h1>we did not found the page click here to got home page <h1>
        <a href="/">back home </a>`);
},)


sever.listen(5000,()=>{

console.log('server is listening to prot 5000 ...')

})

    