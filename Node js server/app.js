const http = require('http');

const server = http.createServer((req,res)=>{ //returns an object
    // console.log(req.url,req.method,req.headers);
    if(req.url === '/'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>')
        res.write('<head><title>Learning Node Js</title></head>')
        res.write('<body><h1>This is served by Node js </h1></body>')
        res.write('</html>')
        return res.end()
    }
    else if(req.url === '/product'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>')
        res.write('<head><title>Learning Node Js</title></head>')
        res.write('<body><h1>Node Js served Product page </h1></body>')
        res.write('</html>')
        return res.end()

    }
        res.setHeader('Content-Type','text/html');
        res.write('<html>')
        res.write('<head><title>Learning Node Js</title></head>')
        res.write('<body><h1>No file exist</h1></body>')
        res.write('</html>')
        res.end()

});
const PORT = 3000;
server.listen(PORT,()=>{
    console.log(`Server is running on address http://localhost:${PORT}`)
});  //3000 --> Port