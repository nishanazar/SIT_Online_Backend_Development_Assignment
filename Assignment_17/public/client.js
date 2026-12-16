const socket = io();

const messages = document.getElementById("messages");
const status = document.getElementById("status");

let currentUser = null;

// Join Room
function joinRoom() {

    const username = document
        .getElementById("username").value.trim();

    const room = document
        .getElementById("room").value;

    if (!username) {
        alert("Enter your name");
        return;
    }

    currentUser = { username, room };

    socket.emit("joinRoom", currentUser);
}

// Connection
socket.on("connect", () => {
    status.textContent = "Connected";

    if (currentUser) {
        socket.emit("joinRoom", currentUser);
    }
});

socket.on("disconnect", () => {
    status.textContent = "Disconnected";
});

// Room joined
socket.on("joined", (room) => {
    messages.replaceChildren();
    status.textContent = "Joined: " + room;
});

// Send Message
document.getElementById("chatForm")
    .addEventListener("submit", (event) => {

        event.preventDefault();

        const input = document.getElementById("message");
        const message = input.value.trim();

        if (!currentUser || !socket.connected) {
            alert("Connect and join a room first");
            return;
        }

        if (message) {
            socket.emit("chatMessage", message);
            input.value = "";
        }
    });
    
// Ek message screen par add karna
// Ek message screen par add karna
function addMessage(data) {

    const wrapper = document.createElement("div");
    wrapper.className = "message";

    // Apna message alag rang/side par dikhane ke liye
    if (currentUser && data.username === currentUser.username) {
        wrapper.classList.add("own");
    }

    const name = document.createElement("span");
    name.className = "msg-user";
    name.textContent = data.username;

    const time = document.createElement("span");
    time.className = "msg-time";
    time.textContent = new Date(data.createdAt).toLocaleString();

    const text = document.createElement("p");
    text.className = "msg-text";
    text.textContent = data.message;

    wrapper.append(name, time, text);

    messages.appendChild(wrapper);
    messages.scrollTop = messages.scrollHeight;
}

// Naya message
socket.on("chatMessage", addMessage);

// Purani chat (room join karte hi)
socket.on("chatHistory", (history) => {
    history.forEach(addMessage);
});

// Notifications
socket.on("notification", (message) => {

    const p = document.createElement("p");

    p.className = "notification";
    p.textContent = message;

    messages.appendChild(p);
    messages.scrollTop = messages.scrollHeight;
});

// Online Users
// Online Users
socket.on("onlineUsers", (users) => {

    const list = document.getElementById("users");

    list.replaceChildren();

    document.getElementById("userCount").textContent = users.length;

    users.forEach((user) => {

        const li = document.createElement("li");

        li.textContent = `🟢 ${user.username}`;

        list.appendChild(li);
    });
});


// Delete all chat
// Clear Chat: sirf apni screen saaf hogi, database mein messages rahenge
document.getElementById("clearBtn").addEventListener("click", () => {
    messages.replaceChildren();
});