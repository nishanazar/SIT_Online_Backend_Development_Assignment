require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const connectDB = require("./db");
const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const users = new Map();

// Sirf ek room ke online users us room ko bhejna
function updateUsers(room) {
    const roomUsers = [...users.values()]
        .filter((user) => user.room === room);

    io.to(room).emit("onlineUsers", roomUsers);
}

// Room ki purani chat nikalna (purane se naye order mein)
async function getHistory(room) {
    const messages = await Message.find({ room })
        .sort({ createdAt: -1 })   // naye messages pehle
        .limit(100)                // sirf aakhri 100 messages
        .lean();

    return messages.reverse();     // ab purane pehle, naye baad mein
}

io.on("connection", (socket) => {

    console.log("Connected:", socket.id);

    // Join Room
    socket.on("joinRoom", async (data) => {

        if (!data || typeof data.username !== "string") return;

        const username = data.username.trim().slice(0, 30);
        const room = data.room;

        if (!username) return;
        if (!["Class A", "Class B"].includes(room)) return;

        const oldUser = users.get(socket.id);

        if (oldUser) {
            socket.leave(oldUser.room);

            socket.to(oldUser.room).emit(
                "notification",
                `${oldUser.username} left the room`
            );
        }

       socket.join(room);

        // User ko online list mein add karein
        users.set(socket.id, {
            username,
            room
        });

        // Agar user ne room badla hai to purane room ki list bhi update karein
        if (oldUser && oldUser.room !== room) {
            updateUsers(oldUser.room);
        }

        socket.emit("joined", room);

        // Purani chat sirf is user ko bhejein
        try {
            const history = await getHistory(room);
            socket.emit("chatHistory", history);
        } catch (error) {
            console.error("History error:", error.message);
            socket.emit("errorMessage", "Chat history load nahi ho saki");
        }

        io.to(room).emit(
            "notification",
            `${username} joined the room`
        );

        updateUsers(room);
    });

    // Live Chat
    socket.on("chatMessage", async (message) => {

        const user = users.get(socket.id);

        if (!user || typeof message !== "string") return;

        message = message.trim().slice(0, 500);

        if (!message) return;

        try {
            // 1. Pehle database mein save karein
            const saved = await Message.create({
                username: user.username,
                room: user.room,
                message: message
            });

            // 2. Phir room ke sab users ko bhejein
            io.to(user.room).emit("chatMessage", {
                username: saved.username,
                message: saved.message,
                createdAt: saved.createdAt
            });
        } catch (error) {
            console.error("Save error:", error.message);
            socket.emit("errorMessage", "Message save nahi ho saka");
        }
    });

    // Disconnect
    socket.on("disconnect", () => {

        const user = users.get(socket.id);

        if (user) {
            users.delete(socket.id);

            io.to(user.room).emit(
                "notification",
                `${user.username} went offline`
            );

            updateUsers(user.room);
        }

        console.log("Disconnected:", socket.id);
    });
});

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`http://localhost:${PORT}`);
    });
});