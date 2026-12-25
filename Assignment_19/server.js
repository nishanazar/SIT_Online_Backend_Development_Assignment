require('dotenv').config();

const express = require('express');
const Stripe = require('stripe');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY
);

app.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const signature = req.headers['stripe-signature'];

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (error) {
      return res.status(400).send(error.message);
    }

    switch (event.type) {
      case 'checkout.session.completed':
        console.log('Checkout completed');
        break;

      case 'payment_intent.payment_failed':
        console.log('Payment failed');
        break;

      case 'invoice.paid':
        console.log('Invoice paid');
        break;

      case 'invoice.payment_failed':
        console.log('Invoice payment failed');
        break;

      case 'customer.subscription.created':
        console.log('Subscription created');
        break;

      case 'customer.subscription.deleted':
        console.log('Subscription deleted');
        break;
    }

    res.json({ received: true });
  }
);

app.use(express.json());
app.use(express.static('public'));

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.post('/api/checkout', async (req, res) => {
  try {
    const { type } = req.body;

    if (!['payment', 'subscription'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid payment type'
      });
    }

    const lineItems = type === 'payment'
      ? [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Personal Training Session'
            },
            unit_amount: 1500
          },
          quantity: 1
        }]
      : [{
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1
        }];

    const session =
      await stripe.checkout.sessions.create({
        mode: type,
        line_items: lineItems,

        success_url:
          'http://localhost:3000/?session_id={CHECKOUT_SESSION_ID}',

        cancel_url:
          'http://localhost:3000/?cancelled=true'
      });

    res.json({ url: session.url });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get('/api/session/:id', async (req, res) => {
  try {
    const session =
      await stripe.checkout.sessions.retrieve(
        req.params.id
      );

    let subscription = null;

    if (session.subscription) {
      subscription =
        await stripe.subscriptions.retrieve(
          session.subscription
        );
    }

    res.json({
      sessionId: session.id,
      paymentStatus: session.payment_status,
      amount: session.amount_total / 100,
      currency: session.currency,
      subscriptionId: subscription?.id || null,
      subscriptionStatus:
        subscription?.status || null
    });

  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
