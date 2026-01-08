import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  const ip = socket.handshake.headers["x-forwarded-for"]?.split(",")[0] || socket.handshake.address;

  console.log(ip);

  socket.on("message", (msg) => {
    io.emit("message", msg);
  });
});

const port = process.env.PORT || 3000;
server.listen(port);
