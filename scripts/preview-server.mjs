import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { dirname, extname, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

const server = createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/" || urlPath === "/preview") {
    res.writeHead(302, { Location: "/preview/" });
    res.end();
    return;
  }

  const requested = urlPath === "/preview/" ? "/preview/index.html" : urlPath;
  const safePath = normalize(requested).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = resolve(rootDir, "." + safePath);

  if (!fullPath.startsWith(rootDir) || !existsSync(fullPath) || statSync(fullPath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  const ext = extname(fullPath).toLowerCase();
  res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  createReadStream(fullPath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`AzureKiln WebUI preview listening at http://${host}:${port}/preview/`);
});
