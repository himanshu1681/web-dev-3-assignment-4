const jwt = require("jsonwebtoken");
const loggerEvents = require("../utils/loggerEvents");

function setupChat(io) {
  // Verify JWT if the client sends one in handshake auth
  io.use((socket, next) => {
    const token = socket.handshake.auth && socket.handshake.auth.token;
    if (!token) {
      return next();
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "lab4_default_jwt_secret");
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error("Authentication failed: invalid token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("joinRoom", ({ room, username }) => {
      if (!room) return;

      const senderName = (socket.user && socket.user.username) || username || "Guest";
      socket.join(room);
      socket.currentRoom = room;
      socket.senderName = senderName;

      loggerEvents.emit("chat:joined", { username: senderName, room });

      socket.to(room).emit("systemMessage", {
        room,
        message: `${senderName} joined the room`
      });
    });

    socket.on("sendMessage", ({ room, message, username }) => {
      const targetRoom = room || socket.currentRoom;
      if (!targetRoom || !message) return;

      const sender = (socket.user && socket.user.username) || socket.senderName || username || "Guest";

      loggerEvents.emit("chat:message", {
        room: targetRoom,
        sender,
        message
      });

      io.to(targetRoom).emit("receiveMessage", {
        room: targetRoom,
        sender,
        message,
        sentAt: new Date().toISOString()
      });
    });

    socket.on("disconnect", () => {
      if (socket.currentRoom && socket.senderName) {
        socket.to(socket.currentRoom).emit("systemMessage", {
          room: socket.currentRoom,
          message: `${socket.senderName} left the room`
        });
      }
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
}

module.exports = setupChat;
