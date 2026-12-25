import crypto from "node:crypto";

export const verifyRazorpaySignature = (
  razorpayOrderId: string,
  paymentId: string,
  signature: string,
) => {
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET as string)
    .update(`${razorpayOrderId}|${paymentId}`)
    .digest("hex");

  return (
    expected.length === signature.length &&
    crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  );
};
