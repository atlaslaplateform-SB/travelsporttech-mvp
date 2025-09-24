import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-08-21",
});

const SUCCESS_URL = "/success";
const CANCEL_URL = "/cancel";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Items invalides ou manquants" });
    }

    items.forEach((item) => {
      if (!item.name || !item.price || !item.quantity) {
        throw new Error("Item invalide");
      }
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: items.map((item) => ({
        price_data: {
          currency: "eur",
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${req.headers.origin}${SUCCESS_URL}`,
      cancel_url: `${req.headers.origin}${CANCEL_URL}`,
    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    if (err.type === "StripeInvalidRequestError") {
      res.status(400).json({ error: "Requête invalide" });
    } else {
      res.status(500).json({ error: "Erreur interne" });
    }
  }
}
