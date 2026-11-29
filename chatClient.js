require("dotenv").config();
const { io } = require("socket.io-client");
const jwt = require("jsonwebtoken");

const SERVER_URL = `http://localhost:${process.env.PORT || 5000}`;

const JWT_SECRET = process.env.JWT_SECRET || "lab4_default_jwt_secret";

// Create sample JWT tokens so we can test authenticated room chat
const token1 = jwt.sign(
  { id: "user1", username: "Rohan", role: "user" },
  JWT_SECRET,
  { expiresIn: "1h" }
);

const token2 = jwt.sign(
  { id: "user2", username: "Ananya", role: "user" },
  JWT_SECRET,
  { expiresIn: "1h" }
);

const client1 = io(SERVER_URL, { auth: { token: token1 } });
const client2 = io(SERVER_URL, { auth: { token: token2 } });

const ROOM_NAME = "webdev-group";

client1.on("connect", () => {
  console.log("Client 1 connected:", client1.id);
  client1.emit("joinRoom", { room: ROOM_NAME });
});

client2.on("connect", () => {
  console.log("Client 2 connected:", client2.id);
  client2.emit("joinRoom", { room: ROOM_NAME });

  setTimeout(() => {
    client2.emit("sendMessage", {
      room: ROOM_NAME,
      message: "Hi Rohan, did you finish Lab 4?"
    });
  }, 500);
});

client1.on("systemMessage", (data) => {
  console.log("[Client 1 - System]:", data.message);
});

let replied = false;

client1.on("receiveMessage", (data) => {
  console.log(`[Client 1 - ${data.room}] ${data.sender}: ${data.message}`);
  if (data.sender !== "Rohan" && !replied) {
    replied = true;
    client1.emit("sendMessage", {
      room: ROOM_NAME,
      message: "Yes! Just testing the room chat right now."
    });
  }
});

client2.on("receiveMessage", (data) => {
  console.log(`[Client 2 - ${data.room}] ${data.sender}: ${data.message}`);
  if (data.sender === "Rohan") {
    setTimeout(() => {
      client1.disconnect();
      client2.disconnect();
      process.exit(0);
    }, 400);
  }
});

client1.on("connect_error", (err) => {
  console.error("Client 1 connection error:", err.message);
});

client2.on("connect_error", (err) => {
  console.error("Client 2 connection error:", err.message);
});
