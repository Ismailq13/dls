require("dotenv").config();
const express = require("express");
const app = express();
app.get("/health", (req, res) => res.json({ ok: true }));

const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
io.on("connection", (socket) => {
  console.log("Pemain masuk:", socket.id);
  socket.emit("sapa", { pesan: "Halo dari server DLS" });
  socket.on("disconnect", () => console.log("Keluar:", socket.id));
});

const db = require("./db");
db.migrate().then(() => {
  server.listen(process.env.PORT, () => console.log("Server jalan"));
});
