import type { NextFunction, Request, Response } from "express";
import { redisClient } from "../config/redis.js";

const rateLimit =
  (prefix: string, limit: number, windowSeconds: number, message: string) =>
  async (req: Request, res: Response, next: NextFunction) => {
    if (req.method === "OPTIONS") {
      next();
      return;
    }

    const key = `${prefix}${req.ip}`;
    const count = await redisClient.incr(key);

    if (count === 1) {
      await redisClient.expire(key, windowSeconds);
    }

    if (count > limit) {
      res.status(429).json({ message });
      return;
    }

    next();
  };

export const apiLimiter = rateLimit(
  "rl:api:",
  100,
  60,
  "Too many requests, try again in a minute",
);

export const loginLimiter = rateLimit(
  "rl:login:",
  10,
  15 * 60,
  "Too many login attempts, try again in 15 minutes",
);
