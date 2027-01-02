import "dotenv/config";
import express from "express";
import { createServer } from "node:http";
import internalRoutes from "./routes/internal.js";
import { initSocket } from "./socket.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "realtime" });
});

app.use("/internal", internalRoutes);

const httpServer = createServer(app);

initSocket(httpServer);

const PORT = process.env.PORT || 5005;

httpServer.listen(PORT, () => {
  console.log(`Realtime service is running on port ${PORT}`);
});
