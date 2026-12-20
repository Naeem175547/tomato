import "dotenv/config";
import cors from "cors";
import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { authorize } from "./middlewares/authorize.js";
import { isAuth } from "./middlewares/isAuth.js";
import { apiLimiter, loginLimiter } from "./middlewares/rateLimit.js";

const app = express();

app.use(cors());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "gateway" });
});

app.use(apiLimiter);
app.use("/api/auth/login", loginLimiter);

app.use(isAuth);
app.use(authorize);

app.use(
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE,
    pathFilter: "/api/auth",
  }),
);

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
