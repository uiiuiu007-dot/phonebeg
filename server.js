const http = require("http");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("PHONE BEG server is running!");
});

const wss = new WebSocket.Server({ server });
const rooms = new Map();

wss.on("connection", (socket) => {
  let roomCode = null;
  let role = null;

  socket.on("message", (raw) => {
    try {
      const msg = JSON.parse(raw.toString());

      if (msg.type === "join") {
        const code = String(msg.code || "");

        if (!/^\d{6}$/.test(code)) {
          socket.send(JSON.stringify({
            type: "error",
            message: "Invalid room code"
          }));
          return;
        }

        const requestedRole = msg.role;

        if (!["phone", "computer"].includes(requestedRole)) {
          return;
        }

        if (!rooms.has(code)) rooms.set(code, {});

        const room = rooms.get(code);

        if (room[requestedRole]) {
          socket.send(JSON.stringify({
            type: "error",
            message: "This role is already connected"
          }));
          return;
        }

        room[requestedRole] = socket;
        roomCode = code;
        role = requestedRole;

        socket.send(JSON.stringify({ type: "joined" }));

        const otherRole =
          requestedRole === "phone" ? "computer" : "phone";

        if (room[otherRole]) {
          socket.send(JSON.stringify({ type: "peer-ready" }));
          room[otherRole].send(
            JSON.stringify({ type: "peer-ready" })
          );
        }

        return;
      }

      if (!roomCode || !role) return;

      const room = rooms.get(roomCode);
      if (!room) return;

      const otherRole =
        role === "phone" ? "computer" : "phone";

      const peer = room[otherRole];

      if (
        peer &&
        ["offer", "answer", "ice-candidate"].includes(msg.type)
      ) {
        peer.send(JSON.stringify(msg));
      }
    } catch {
      socket.send(JSON.stringify({
        type: "error",
        message: "Invalid message"
      }));
    }
  });

  socket.on("close", () => {
    if (!roomCode || !rooms.has(roomCode)) return;

    const room = rooms.get(roomCode);

    if (room[role] === socket) {
      delete room[role];
    }

    const otherRole =
      role === "phone" ? "computer" : "phone";

    if (room[otherRole]) {
      room[otherRole].send(
        JSON.stringify({ type: "peer-disconnected" })
      );
    }

    if (!room.phone && !room.computer) {
      rooms.delete(roomCode);
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("PHONE BEG server running on port " + PORT);
});
        
