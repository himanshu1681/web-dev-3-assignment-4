const EventEmitter = require("events");

const loggerEvents = new EventEmitter();

function getTime() {
  return new Date().toISOString();
}

loggerEvents.on("user:signup", (data) => {
  console.log(`[EVENT ${getTime()}] New user signed up: ${data.username} (${data.role})`);
});

loggerEvents.on("user:login", (data) => {
  console.log(`[EVENT ${getTime()}] User logged in: ${data.email}`);
});

loggerEvents.on("note:created", (data) => {
  console.log(`[EVENT ${getTime()}] Note created: "${data.title}" by user ${data.userId}`);
});

loggerEvents.on("note:updated", (data) => {
  console.log(`[EVENT ${getTime()}] Note updated: ${data.noteId} by user ${data.userId}`);
});

loggerEvents.on("note:deleted", (data) => {
  console.log(`[EVENT ${getTime()}] Note deleted: ${data.noteId} by user ${data.userId}`);
});

loggerEvents.on("chat:joined", (data) => {
  console.log(`[EVENT ${getTime()}] ${data.username} joined room "${data.room}"`);
});

loggerEvents.on("chat:message", (data) => {
  console.log(`[EVENT ${getTime()}] Message in "${data.room}" from ${data.sender}: ${data.message}`);
});

module.exports = loggerEvents;
