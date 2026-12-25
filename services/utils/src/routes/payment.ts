import { Router } from "express";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../controllers/payment.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = Router();
router.post("/create", isAuth, createRazorpayOrder);
router.post("/verify", isAuth, verifyRazorpayPayment);
export default router;
