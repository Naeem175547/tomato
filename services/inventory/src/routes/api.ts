import { Router } from "express";
import uploadRoutes from "./upload.js";

const router = Router();

router.use(uploadRoutes);

export default router;
