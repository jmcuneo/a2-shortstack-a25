const http = require("http"),
    fs   = require("fs"),
    mime = require("mime"),
    dir  = "public/",
    port = 3000;

const appdata = [
  { model: "toyota", year: 1999, mpg: 23 },
  { model: "honda",  year: 2004, mpg: 30 },
  { model: "ford",   year: 1987, mpg: 14 }
];

const server = http.createServer((request, response) => {
  if (request.method === "GET") {
    handleGet(request, response);
  } else if (request.method === "POST") {
    handlePost(request, response);
  }
});

function handleGet(request, response) {
  if (request.url === "/") {
    sendFile(response, dir + "index.html");
  } else if (request.url === "/data") {
    const now = new Date().getFullYear();
    const withAge = appdata.map(item => ({
      ...item,
      age: now - item.year
    }));
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(withAge));
  } else {
    sendFile(response, dir + request.url);
  }
}

function handlePost(request, response) {
  let body = "";
  request.on("data", chunk => body += chunk);
  request.on("end", () => {
    const url = request.url.split("?")[0];

    if (url === "/add") {
      const { model, year, mpg } = JSON.parse(body);
      appdata.push({
        model,
        year: parseInt(year),
        mpg:  parseInt(mpg)
      });
      response.writeHead(200, { "Content-Type": "application/json" });
      return response.end(JSON.stringify({ status: "ok" }));
    }

    if (url === "/delete") {
      const { index } = JSON.parse(body);
      if (index >= 0 && index < appdata.length) {
        appdata.splice(index, 1);
        response.writeHead(200, { "Content-Type": "application/json" });
        return response.end(JSON.stringify({ status: "deleted" }));
      }
    }

    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("404 Not Found");
  });
}

function sendFile(response, filename) {
  const type = mime.getType(filename) || "text/plain";
  fs.readFile(filename, (err, content) => {
    if (err) {
      response.writeHead(404);
      response.end("404 Error: File Not Found");
    } else {
      response.writeHead(200, { "Content-Type": type });
      response.end(content);
    }
  });
}

server.listen(process.env.PORT || port, () => {
  console.log(`Server running on http://localhost:${port}/`);
});
