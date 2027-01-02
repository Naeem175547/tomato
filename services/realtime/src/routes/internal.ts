import { Router } from "express";
import { internalKey } from "../middlewares/internalKey.js";
import { io } from "../socket.js";

const router = Router();
router.post("/emit", internalKey, (req, res) => {
  const { room, event, payload } = req.body ?? {};
  if (typeof room !== "string" || typeof event !== "string") {
    res.status(400).json({ message: "room and event are required" });
    return;
  }
  io.to(room).emit(event, payload);
  res.json({ message: "Event sent", room, event });
});

export default router;
