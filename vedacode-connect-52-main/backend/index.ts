import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

// ESM __dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // allow all; can restrict later
    methods: ["GET", "POST"],
  },
});

// Serve React frontend
app.use(express.static(path.join(__dirname, "../dist")));
app.get("*", (_, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});

// Track rooms and connected users
const rooms: Record<string, string[]> = {};

interface OfferData {
  offer: any;
  to: string;
  roomId: string;
}

interface AnswerData {
  answer: any;
  to: string;
  roomId: string;
}

interface IceCandidateData {
  candidate: any;
  to: string;
  roomId: string;
}

io.on("connection", (socket) => {
  console.log("🔗 User connected:", socket.id);

  socket.on("join-room", (roomId: string) => {
    socket.join(roomId);
    if (!rooms[roomId]) rooms[roomId] = [];
    rooms[roomId].push(socket.id);

    console.log(`📢 User ${socket.id} joined room ${roomId}`);

    socket.to(roomId).emit("user-joined", socket.id);
    socket.emit("existing-users", rooms[roomId].filter((id) => id !== socket.id));
  });

  socket.on("offer", (data: OfferData) => {
    socket.to(data.to).emit("offer", { offer: data.offer, from: socket.id });
  });

  socket.on("answer", (data: AnswerData) => {
    socket.to(data.to).emit("answer", { answer: data.answer, from: socket.id });
  });

  socket.on("ice-candidate", (data: IceCandidateData) => {
    socket.to(data.to).emit("ice-candidate", { candidate: data.candidate, from: socket.id });
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    for (const roomId in rooms) {
      rooms[roomId] = rooms[roomId].filter((id) => id !== socket.id);
      socket.to(roomId).emit("user-left", socket.id);
      if (rooms[roomId].length === 0) delete rooms[roomId];
    }
  });
});

// Start server
const PORT = 3003;
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
