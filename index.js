
import { createServer } from "http";
import { readFile } from "fs";

const server = createServer();

server.on("request", (req, res) => {
  if (!req.method === "GET") return
  switch (req.url) {
    case "/":
      readFile('./home.html', function (err, data) {
        if (err) {
          throw err;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
        return;
      });
      break;
    case "/about":
      readFile('./about.html', function (err, data) {
        if (err) {
          throw err;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
        return;
      });
      break;
    case "/contact-me":
      readFile('./contact.html', function (err, data) {
        if (err) {
          throw err;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
        return;
      });
      break;
    default:
      readFile('./404.html', function (err, data) {
        if (err) {
          throw err;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
        return;
      });
      break;
  }
})
server.listen(8000);
