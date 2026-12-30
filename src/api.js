require("dotenv").config();
const http = require("node:http");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 3000);
const API_KEY = process.env.NOVARIS_HUB_API_KEY;

if (!API_KEY) {
  console.error("Missing NOVARIS_HUB_API_KEY. Set it in Railway Variables.");
  process.exit(1);
}

const send = (res, status, data) => {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-api-key"
  });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, { ok: true, service: "Novaris Hub API" });
  }

  if (!["GET"].includes(req.method)) {
    return send(res, 405, { error: "Method not allowed" });
  }

  const suppliedKey = req.headers["x-api-key"] || "";
  const a = Buffer.from(String(suppliedKey));
  const b = Buffer.from(API_KEY);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return send(res, 401, { error: "Invalid or missing API key" });
  }

  if (url.pathname === "/api/products") {
    // Product storage and Roblox hub synchronisation will be added in the next stage.
    return send(res, 200, { products: [] });
  }

  return send(res, 404, { error: "Endpoint not found" });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Novaris Hub API listening on port ${PORT}`);
});
