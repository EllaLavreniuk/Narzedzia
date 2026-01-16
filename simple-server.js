const http = require("http");
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "tasks.json");

// Upewnij się że plik istnieje
if (!fs.existsSync(path.dirname(DATA_FILE))) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === "/api/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "Server is running" }));
  } else if (req.url === "/api/tasks" && req.method === "GET") {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    res.writeHead(200);
    res.end(data);
  } else if (req.url === "/api/tasks" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const { title, description } = JSON.parse(body);
        const tasks = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
        const newId =
          tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
        const newTask = {
          id: newId,
          title,
          description: description || "",
          completed: false,
          createdAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
        res.writeHead(201);
        res.end(JSON.stringify(newTask));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: e.message }));
      }
    });
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Task Manager Server running on port ${PORT}`);
});
