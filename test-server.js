const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "Server is running" }));
  } else if (req.url === "/api/tasks") {
    res.writeHead(200);
    res.end(JSON.stringify([]));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

const PORT = 4000;
