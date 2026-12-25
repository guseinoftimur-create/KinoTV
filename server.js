// Локальный сервер. Для запуска нужен только Node.js.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");


const files = {
  "/": "index.html",
  "/style.css": "style.css",
  "/app.js": "app.js",
  "/api.js": "api.js",
  "/storage.js": "storage.js",
  "/ui.js": "ui.js"
};

http.createServer((request, response) => {
  const url = request.url;

  if (!Object.hasOwn(files, url)) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  const types = { html: "text/html", css: "text/css", js: "text/javascript" };
  const file = files[url];
  const type = types[file.split(".")[1]];
  response.setHeader("Content-Type", type + "; charset=utf-8");
  response.end(fs.readFileSync(path.join(__dirname, file)));
}).listen(3181, "127.0.0.1", () => {
  console.log("http://127.0.0.1:3181");
});


