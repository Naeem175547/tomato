import "dotenv/config";
import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "gateway" });
});



app.use(
  createProxyMiddleware({
    target: process.env.RESTAURANT_SERVICE,
    pathFilter: "/graphql",
  }),
);  

app.use(
  createProxyMiddleware({
    target: process.env.INVENTORY_SERVICE,
    pathFilter: "/api/v1",
  }),
);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Gateway is running on port ${PORT}`);
});
