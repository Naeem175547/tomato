import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export interface TokenUser {
  id: number;
  role: string | null;
}

export interface AuthRequest extends Request {
  user?: TokenUser;
}

export const isAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Please Login - No auth header" });
    return;
  }

  const token = header.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Please Login - Token missing" });
    return;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SEC!) as {
      user: TokenUser;
    };
    req.user = payload.user;
    next();
  } catch {
    res.status(401).json({ message: "Please Login - Invalid token" });
  }
};

export const isSeller = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  if (req.user?.role !== "seller") {
    res.status(403).json({ message: "Only sellers can upload images" });
    return;
  }
  next();
};
