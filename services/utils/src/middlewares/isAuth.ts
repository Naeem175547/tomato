import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { TokenUser } from "../types/express.js";

interface JwtPayload {
  user: TokenUser;
}

export const isAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Please Login - No auth header" });
    return;
  }

  try {
    const payload = jwt.verify(
      authHeader.split(" ")[1],
      process.env.JWT_SEC as string,
    ) as JwtPayload;
    res.user = payload.user;
    next();
  } catch {
    res.status(401).json({ message: "Please Login - Invalid token" });
  }
};
