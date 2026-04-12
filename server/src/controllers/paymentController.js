import asyncHandler from 'express-async-handler';
import Stripe from 'stripe';

export const createPaymentIntent = asyncHandler(async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    res.status(501);
    throw new Error('Stripe is not configured on this server');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { amount } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(Number(amount) * 100),
    currency: 'usd',
    automatic_payment_methods: { enabled: true }
  });

  res.json({ clientSecret: paymentIntent.client_secret });
});
