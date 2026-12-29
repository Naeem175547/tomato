import type { Request, Response } from "express";
import { stripe } from "../config/stripe.js";
import { getOrderForPayment } from "../utils/getOrderForPayment.js";

export const createStripeSession = async (req: Request, res: Response) => {
  if (!stripe) {
    res.status(503).json({ message: "Stripe key missing" });
    return;
  }

  const order = await getOrderForPayment(req, res, "stripe");
  if (!order) {
    return;
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: order.currency.toLowerCase(),
            product_data: { name: `Tomato order #${order.orderId}` },
            unit_amount: Math.round(order.amount * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/orders`,
      metadata: { orderId: String(order.orderId) },
    });

    res.json({ url: session.url });
  } catch {
    res.status(502).json({ message: "Could not create Stripe session" });
  }
};
