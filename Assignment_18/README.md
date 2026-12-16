# Inventory Management System

REST API to manage products and categories using Node.js, Express, PostgreSQL and Sequelize.

## Setup

1. Create a PostgreSQL database named `inventory_db`.
2. Copy `.env.example` to `.env` and add your database password and port.
3. Run:

```bash
npm install
npm start
```

The server runs at `http://localhost:5000` (default port).

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/categories` | Add a category |
| GET | `/categories` | View all categories |
| POST | `/products` | Add a product |
| GET | `/products` | View all products |
| GET | `/products/:id` | View one product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Validation

- Required fields cannot be empty.
- Price and quantity cannot be negative.
- A product must belong to an existing category.

Screenshots of Postman tests and pgAdmin records are in the `screenshots` folder.