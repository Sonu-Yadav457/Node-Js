const http = require('http');

const server = http.createServer((req,res)=>{
    console.log(req);
})
server.listen(3002,()=>{
    console.log('Server is running at http://localhost:3002');
})