import type { Request, Response } from "express";

export interface OrderForPayment {
  orderId: number;
  userId: number;
  amount: number;
  currency: string;
  paymentMethod: string;
}

const providerNames = { razorpay: "Razorpay", stripe: "Stripe" };

export const getOrderForPayment = async (
  req: Request,
  res: Response,
  provider: "razorpay" | "stripe",
) => {
  const user = res.user;
  const orderId = Number(req.body?.orderId);

  if (user?.role !== "customer") {
    res.status(403).json({ message: "Only customers can pay" });
    return null;
  }

  if (!Number.isInteger(orderId) || orderId < 1) {
    res.status(400).json({ message: "orderId is required" });
    return null;
  }

  let order: OrderForPayment;

  try {
    const orderRes = await fetch(
      `${process.env.RESTAURANT_SERVICE}/internal/orders/${orderId}/payment`,
      {
        headers: {
          "x-internal-key": process.env.INTERNAL_SERVICE_KEY as string,
        },
      },
    );

    if (!orderRes.ok) {
      res.status(orderRes.status).json(await orderRes.json());
      return null;
    }

    order = (await orderRes.json()) as OrderForPayment;
  } catch {
    res.status(502).json({ message: "Restaurant service unavailable" });
    return null;
  }

  if (order.userId !== user.id) {
    res.status(404).json({ message: "Order not found" });
    return null;
  }

  if (order.paymentMethod !== provider) {
    res.status(400).json({
      message: `This order is not paid with ${providerNames[provider]}`,
    });
    return null;
  }

  return order;
};
