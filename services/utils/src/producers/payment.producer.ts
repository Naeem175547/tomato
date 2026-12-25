import { channel, PAYMENT_QUEUE } from "../config/rabbitmq.js";

interface PaymentSuccess {
  orderId: number;
  paymentId: string;
  provider: "razorpay" | "stripe";
}

export const publishPaymentSuccess = (data: PaymentSuccess) => {
  channel.sendToQueue(
    PAYMENT_QUEUE,
    Buffer.from(JSON.stringify({ type: "PAYMENT_SUCCESS", data })),
    { persistent: true },
  );
};
