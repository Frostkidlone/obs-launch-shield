
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", service: "OBS LaunchShield" }));
    return;
  }

  res.writeHead(200);
  res.end("OBS LaunchShield backend running");
});

server.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
