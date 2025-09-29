const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const stripe = require("stripe")(process.env.STRIPE_KEY);

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "success",
  });
});

app.post("/payment/create", async (req, res) => {
  const total = parseInt(req.query.total);
  if (total > 0) {
    const paymentsIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    res.status(201).json({
      clientSecret: paymentsIntent.client_secret,
    });
  } else {
    res.status(403).json({
      message: "total must be greater than 0",
    });
  }
});

exports.api = onRequest(app);

// const functions = require("firebase-functions");
// const admin = require("firebase-admin");
// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const stripe = require("stripe");

// dotenv.config();
// admin.initializeApp();
// const db = admin.firestore();

// // Initialize Stripe with your secret key from .env
// const stripeClient = stripe(process.env.STRIPE_KEY);

// const app = express();

// // Middleware
// app.use(cors({ origin: true }));
// app.use(express.json());

// // Test endpoint
// app.get("/", (req, res) => {
//   res.status(200).json({ message: "API is working!" });
// });

// // Create PaymentIntent endpoint
// app.post("/payment/create", async (req, res) => {
//   const { total } = req.body; // POST body must include total
//   const amount = parseInt(total);

//   if (isNaN(amount) || amount <= 0) {
//     return res.status(400).json({ error: "Total must be greater than 0" });
//   }

//   try {
//     // Create Stripe PaymentIntent
//     const paymentIntent = await stripeClient.paymentIntents.create({
//       amount: amount,
//       currency: "usd",
//     });

//     // Save payment info to Firestore
//     await db.collection("payments").add({
//       amount: amount,
//       paymentIntentId: paymentIntent.id,
//       createdAt: new Date(),
//     });

//     res.status(201).json({ clientSecret: paymentIntent.client_secret });
//   } catch (err) {
//     console.error("Stripe error:", err);
//     res.status(500).json({ error: "Payment failed" });
//   }
// });

// // Export as Firebase Function
// exports.api = functions.https.onRequest(app);
