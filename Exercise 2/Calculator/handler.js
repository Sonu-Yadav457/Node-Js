const fs = require("fs");
const SumRequestHandler = require('./Sum')
const requestListener = (req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home</title>
</head>
<body>
    <h1>Welcome to the home page</h1>
    <a href="/calculator">Calculator</a>
</body>
</html>   
        `);
    return res.end();
  } else if (req.url === "/calculator") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
        <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
</head>
<body>
    <form method="POST" action=/calculate-result>
        <label for="inp1">Number 1</label>
        <input type="number" id="number1" name="number1"><br>
        <label for="inp2">Number 2</label>
        <input type="number" id="number2" name="number2"><br>
        <button type="submit">Sum</button>
    </form>
</body>
</html>        
    `);
    return res.end();
  } else if (req.url === "/calculate-result" && req.method == "POST") {
     return SumRequestHandler(req,res);
  }
  res.setHeader("Content-Type", "text/html");
  res.write(`
                <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sum</title>
</head>
<body>
    <h1>You are at wrong page</h1>
</body>
</html>        
        `);
  return res.end();
};

module.exports = requestListener;
