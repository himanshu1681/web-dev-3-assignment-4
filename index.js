const http = require("http");
const express = require("express");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./db/connect");
const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");
const setupChat = require("./socket/chatHandler");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Secure Notes and Chat API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

setupChat(io);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
  });
});
