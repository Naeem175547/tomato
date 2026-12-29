import type { Request, Response } from "express";
import { publishPaymentSuccess } from "../producers/payment.producer.js";
import { razorpay } from "../config/razorpay.js";
import { getOrderForPayment } from "../utils/getOrderForPayment.js";
import { verifyRazorpaySignature } from "../utils/verifyRazorpay.js";

export const createRazorpayOrder = async (req: Request, res: Response) => {
  if (!razorpay) {
    res.status(503).json({ message: "Razorpay keys missing" });
    return;
  }

  const order = await getOrderForPayment(req, res, "razorpay");
  if (!order) {
    return;
  }

  try {
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(order.amount * 100),
      currency: order.currency,
      receipt: String(order.orderId),
    });

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch {
    res.status(502).json({ message: "Could not create Razorpay order" });
  }
};

export const verifyRazorpayPayment = async (req: Request, res: Response) => {
  if (!razorpay) {
    res.status(503).json({ message: "Razorpay keys missing" });
    return;
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body ?? {};

  if (
    typeof razorpay_order_id !== "string" ||
    typeof razorpay_payment_id !== "string" ||
    typeof razorpay_signature !== "string"
  ) {
    res.status(400).json({ message: "Payment details are required" });
    return;
  }

  if (
    !verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    )
  ) {
    res.status(400).json({ message: "Payment verification failed" });
    return;
  }

  try {
    const razorpayOrder = await razorpay.orders.fetch(razorpay_order_id);

    publishPaymentSuccess({
      orderId: Number(razorpayOrder.receipt),
      paymentId: razorpay_payment_id,
      provider: "razorpay",
    });

    res.json({ message: "Payment verified successfully" });
  } catch {
    res.status(502).json({ message: "Could not verify payment" });
  }
};
