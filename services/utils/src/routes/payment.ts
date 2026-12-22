import { Router } from "express";
import { createRazorpayOrder } from "../controllers/payment.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = Router();
router.post("/create", isAuth, createRazorpayOrder);
export default router;
