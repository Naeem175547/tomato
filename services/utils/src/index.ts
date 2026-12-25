import "dotenv/config";
import express from "express";
import "./config/rabbitmq.js";
import paymentRoutes from "./routes/payment.js";
const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "utils" });
});
app.use("/api/payment", paymentRoutes);
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Utils service is running on port ${PORT}`);
});
