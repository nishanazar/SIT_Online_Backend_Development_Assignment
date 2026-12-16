# Real-Time Chat Application with Chat History

A real-time chat app built with **Node.js, Express, Socket.IO and MongoDB**.
Users join a room (Class A or Class B), chat live, and see the previous messages
of that room even after a refresh or server restart.

## Features

- Join a room with a username
- Real-time messaging with Socket.IO
- Messages saved in MongoDB (username, message, room, date and time)
- Room-wise chat history loaded in chronological order on join
- Online users list with count, and join/leave notifications
- Clean and responsive interface

## How It Works

![How the chat app works](docs/chat_app_diagram.svg)

1. **Join:** the user types a name and picks Class A or Class B.
2. **See old chat:** the server reads the old messages of that room from the database.
3. **Send a message:** the server saves it in the database first.
4. **Everyone sees it:** only the users in the same room receive the message.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project folder:

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

3. Start the server:

```bash
npm start
```

4. Open `http://localhost:3000` in the browser.

## Database Schema

Database: `chat_app` | Collection: `messages`

| Field | Type | Description |
|---|---|---|
| username | String | Sender's name |
| room | String | Class A or Class B |
| message | String | Message text |
| createdAt | Date | Date and time (automatic) |

## Project Structure

```
Assignment_17/
├── models/Message.js
├── public/ (index.html, client.js, style.css)
├── db.js
├── server.js
└── package.json
```

## Author

Nisha Nazar