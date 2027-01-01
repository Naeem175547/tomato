import "dotenv/config";
import cors from "cors";
import express from "express";
import { authorize } from "./middlewares/authorize.js";
import { isAuth } from "./middlewares/isAuth.js";
import { proxy } from "./middlewares/proxy.js";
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

app.use(proxy(process.env.AUTH_SERVICE as string, "/api/auth"));

app.use(proxy(process.env.RESTAURANT_SERVICE as string, "/graphql"));

app.use(proxy(process.env.INVENTORY_SERVICE as string, "/api/v1"));

app.use(proxy(process.env.UTILS_SERVICE as string, "/api/payment"));

app.use(proxy(process.env.RIDER_SERVICE as string, "/api/rider"));

// app.use(
//   createProxyMiddleware({
//     target: process.env.INVENTORY_SERVICE,
//     pathFilter: "/api/v1",
//   }),
// );

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Gateway is running on port ${PORT}`);
});
