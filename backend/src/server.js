const http = require("http");
const app = require("./app");
const { port } = require("./config");

const server = http.createServer(app);
server.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
