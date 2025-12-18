const http = require("http");
const myListener = require('./handler');
const server = http.createServer(myListener);
server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
