const express = require('express');
const Stripe = require('stripe');
const cors = require('cors');
require('dotenv').config();

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const app = express();
app.use(cors());
app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  try {
    const { amount, currency, description, customer_email, metadata } = req.body;
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: customer_email,
      line_items: [{
        price_data: {
          currency: currency,
          product_data: {
            name: 'Proyecto NeoCode AI',
            description: description,
          },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      }],
      metadata: metadata,
      success_url: 'https://tusitio.com/gracias.html',  // Cámbialo después
      cancel_url: 'https://tusitio.com/cancel.html',    // Cámbialo después
    });
    res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor Stripe listo en puerto ${PORT}`));