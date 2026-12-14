# Library Management REST API

A REST API built with Node.js, Express.js, MongoDB and Mongoose (MVC).

## Installation
```bash
npm install
```

## MongoDB Setup
Create a `.env` file in the root folder:
```
PORT=3000
MONGO_URI=your_mongodb_connection_string_here
```
For MongoDB Atlas, also add your IP address in **Network Access**.

## Run
```bash
npm start
```
Server runs on `http://localhost:3000`

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/books | Create a book |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Replace a book |
| PATCH | /api/books/:id | Update selected fields |
| DELETE | /api/books/:id | Delete a book |
| GET | /api/books/search?title=Node | Search by title |
| GET | /api/books/available | Get available books |

## Sample Body (POST)
```json
{
  "title": "Node.js Basics",
  "author": "Nisha",
  "category": "Programming",
  "publishedYear": 2025
}
```