import { Router } from "express";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../controllers/payment.js";
import {
  createStripeSession,
  verifyStripeSession,
} from "../controllers/stripe.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = Router();
router.post("/create", isAuth, createRazorpayOrder);
router.post("/verify", isAuth, verifyRazorpayPayment);
router.post("/stripe/create", isAuth, createStripeSession);
router.post("/stripe/verify", isAuth, verifyStripeSession);
export default router;
