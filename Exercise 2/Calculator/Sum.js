const fs = require('fs')
const SumRequestHandler = (req,res) =>{
    const body = []
    req.on('data',(chunks)=>{
        console.log(chunks);
        body.push(chunks);
    })
    req.on('end',()=>{
        const fullBody = Buffer.concat(body).toString();
        const params = new URLSearchParams(fullBody);
        const bodyObject = Object.fromEntries(params);
        console.log(bodyObject);
        const result = Number(bodyObject["number1"]) + Number(bodyObject["number2"]);
        console.log(result);
        // fs.writeFileSync("Calculated-Sum.txt",JSON.stringify(bodyObject));
        res.setHeader('Content-Type','text/html');
        res.write(`
            <html>
                <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result</title>
</head>
<body>
    <h1>Sum of two numbers is ${result}</h1>
    
</body>
</html>
            `);
        res.end();
  })    

    // res.setHeader('Location','/'); //Redirect to default page
    //     res.statusCode = 302;
}
module.exports = SumRequestHandler;