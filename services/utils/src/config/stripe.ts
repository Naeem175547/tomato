import Stripe from "stripe";
const secretKey = process.env.STRIPE_SECRET_KEY;
export const stripe = secretKey ? new Stripe(secretKey) : null;

if (!stripe) {
  console.log("Stripe key missing - Stripe routes return 503");
}
