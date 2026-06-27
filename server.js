// Minimal Node.js HTTP server for ZeroDeploy.
// The runtime contract: listen on the port provided in $PORT, on all interfaces.
const http = require("http");

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Hello from ZeroDeploy — Node.js\n");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Listening on port ${port}`);
});
