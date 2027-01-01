import type { Request, Response } from "express";
import { stripe } from "../config/stripe.js";
import { publishPaymentSuccess } from "../producers/payment.producer.js";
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
  } catch (err) {
    console.error("Stripe create failed:", (err as Error).message);
    res.status(502).json({ message: "Could not create Stripe session" });
  }
};

export const verifyStripeSession = async (req: Request, res: Response) => {
  if (!stripe) {
    res.status(503).json({ message: "Stripe key missing" });
    return;
  }

  const sessionId = req.body?.sessionId;

  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    res.status(400).json({ message: "sessionId is required" });
    return;
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      res.status(400).json({ message: "Payment is not completed" });
      return;
    }

    const orderId = Number(session.metadata?.orderId);

    publishPaymentSuccess({
      orderId,
      paymentId:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.id,
      provider: "stripe",
    });

    res.json({ message: "Payment verified successfully", orderId });
  } catch {
    res.status(502).json({ message: "Could not verify payment" });
  }
};
