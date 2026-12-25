# Online Fitness Membership System

A simple fitness membership system integrated with Stripe Sandbox.

## Features

- Personal Training Session ($15)
- Monthly Membership ($25)
- Stripe Checkout Integration
- Payment Status Verification
- Stripe Webhooks
- Swagger API Documentation

## Technologies Used

- HTML, CSS, JavaScript
- Node.js and Express.js
- Stripe API
- Swagger

## Installation

```bash
npm install
```

Create a `.env` file and add your Stripe Sandbox keys.

```env
STRIPE_SECRET_KEY=your_secret_key
STRIPE_PUBLISHABLE_KEY=your_publishable_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
STRIPE_PRICE_ID=your_subscription_price_id
```

## Run Project

```bash
node server.js
```

Open `http://localhost:3000`

## API Documentation

Open `http://localhost:3000/api-docs`

## Stripe Test Cards

- Successful Payment: `4242 4242 4242 4242`
- Declined Payment: `4000 0000 0000 0002`

