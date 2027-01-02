import type { NextFunction, Request, Response } from "express";

export const internalKey = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (req.headers["x-internal-key"] !== process.env.INTERNAL_SERVICE_KEY) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  next();
};
