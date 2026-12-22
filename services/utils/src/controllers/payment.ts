import type { Request, Response } from "express";
import { razorpay } from "../config/razorpay.js";

interface OrderForPayment {
  orderId: number;
  userId: number;
  amount: number;
  currency: string;
  paymentMethod: string;
}

export const createRazorpayOrder = async (req: Request, res: Response) => {
  const user = res.user;
  const orderId = Number(req.body?.orderId);

  if (user?.role !== "customer") {
    res.status(403).json({ message: "Only customers can pay" });
    return;
  }

  if (!Number.isInteger(orderId) || orderId < 1) {
    res.status(400).json({ message: "orderId is required" });
    return;
  }

  const orderRes = await fetch(
    `${process.env.RESTAURANT_SERVICE}/internal/orders/${orderId}/payment`,
    {
      headers: { "x-internal-key": process.env.INTERNAL_SERVICE_KEY as string },
    },
  );

  if (!orderRes.ok) {
    res.status(orderRes.status).json(await orderRes.json());
    return;
  }

  const order = (await orderRes.json()) as OrderForPayment;

  if (order.userId !== user.id) {
    res.status(404).json({ message: "Order not found" });
    return;
  }

  if (order.paymentMethod !== "razorpay") {
    res.status(400).json({ message: "This order is not paid with Razorpay" });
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
