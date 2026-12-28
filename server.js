
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      application: "RADAR ULTRA",
      status: "online",
      version: "1.0.0"
    }));
  }

  if (req.url === "/health") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      status: "healthy",
      server: "RADAR ULTRA"
    }));
  }

  if (req.url === "/api/status") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      status: "ready",
      scan_active: false,
      synchronized: false,
      eggs: [],
      message: "Esperando una fuente autorizada de datos."
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    error: "Ruta no encontrada"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`RADAR ULTRA activo en el puerto ${PORT}`);
});
