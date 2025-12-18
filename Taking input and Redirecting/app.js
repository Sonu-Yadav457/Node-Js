const http = require('http');
const fs = require('fs');
const server = http.createServer((req,res)=>{
    if(req.url === '/'){
       
        res.write('<html>')
        res.write('<head><title>Taking User Input</title></head>')
        res.write('<body>');
        res.write('<h1>Taking User Input</h1>');
        res.write('<form action="/submit-details" method="POST">')
        res.write('<label for="userName">UserName</label><br>')
        res.write('<input type="text" name="username" id=""userName/><br>')
        res.write('<label for="password">Password</label><br>')
        res.write('<input type="password" name="password" id="password"/><br>')
        res.write('<input type="submit" value="Submit"');
        res.write('</body>');
        res.write('</html>')
        return res.end();
    }
    else if(req.url.toLowerCase() === '/submit-details' && req.method == 'POST'){
        fs.writeFileSync("userDetails.txt","Text Obtained...");
        res.statusCode = 302;
        res.setHeader('Location','/'); //Redirect to default page
        return res.end();
    }
      res.setHeader('Content-Type','text/html');
        res.write('<html>')
        res.write('<head><title>Warning</title></head>')
        res.write('<body><h1>No file exist</h1></body>')
        res.write('</html>')
        res.end()

})
const PORT = 3000;
server.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})