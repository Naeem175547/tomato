import { Router } from "express";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../controllers/payment.js";
import { createStripeSession } from "../controllers/stripe.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = Router();
router.post("/create", isAuth, createRazorpayOrder);
router.post("/verify", isAuth, verifyRazorpayPayment);
router.post("/stripe/create", isAuth, createStripeSession);
export default router;
