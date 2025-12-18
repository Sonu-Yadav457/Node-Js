const http = require("http");
const server = http.createServer((req, res) => {
    console.log(req.url,req.method);
  res.setHeader("Content-Type", "text/html");
  if(req.url === '/home'){
        res.write('<h1>Welcome to Home</h1>')
    }
  else if(req.url === '/men'){
        res.write('<h1>Welcome to men</h1>')
    }
  else if(req.url === '/women'){
        res.write('<h1>Welcome to women</h1>')
    }
  else if(req.url === '/kids'){
        res.write('<h1>Welcome to kids</h1>')
    }
    else if(req.url === '/cart'){
        res.write('<h1>Welcome to cart</h1>')
    }
    else{
        res.write('<h1>Why are you roaming on my website</h1>')
    }
  res.write(`
        <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Myntra Navigation</title>
</head>
<body>
    <nav>
        <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/men">Men</a></li>
            <li><a href="/women">Women</a></li>
            <li><a href="/kids">Kids</a></li>
            <li><a href="/cart">Cart</a></li>
        </ul>
    </nav>
</body>
</html>
    `);
    res.end();
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
