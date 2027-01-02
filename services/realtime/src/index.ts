import "dotenv/config";
import express from "express";
const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "realtime" });
});
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Realtime service is running on port ${PORT}`);
});
