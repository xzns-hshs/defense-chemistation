// Optional local preview. The game also works by opening index.html directly.
const { createServer } = require("node:http");
const { readFile } = require("node:fs");
const { join } = require("node:path");

const files = new Map([
  ["/index.html", "text/html; charset=utf-8"],
  ["/style.css", "text/css; charset=utf-8"],
  ["/game.js", "text/javascript; charset=utf-8"],
  ["/sound.js", "text/javascript; charset=utf-8"],
  ["/assets/audio.js", "text/javascript; charset=utf-8"],
  ["/assets/menu.png", "image/png"],
  ["/assets/pixel.woff2", "font/woff2"],
  ["/assets/font-license.txt", "text/plain; charset=utf-8"]
]);
const server = createServer((request, response) => {
  const path = request.url.split("?")[0];
  const file = path === "/" ? "/index.html" : path;
  if (!files.has(file) || !["GET", "HEAD"].includes(request.method)) {
    response.writeHead(404).end();
    return;
  }
  readFile(join(__dirname, file), (error, data) => {
    if (error) return response.writeHead(404).end();
    response.writeHead(200, { "Content-Type": files.get(file), "Cache-Control": "no-store" });
    response.end(data);
  });
});
server.listen(4173, "127.0.0.1", () => console.log("ChemiStation is ready at http://127.0.0.1:4173/"));
