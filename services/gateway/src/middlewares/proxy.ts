import type { NextFunction, Request, Response } from "express";

export const proxy =
  (target: string, pathPrefix: string) =>
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.path.startsWith(pathPrefix)) {
      next();
      return;
    }

    const headers: Record<string, string> = {};
    if (req.headers.authorization) {
      headers.authorization = req.headers.authorization;
    }
    if (req.headers["content-type"]) {
      headers["content-type"] = req.headers["content-type"];
    }

    try {
      const response = await fetch(target + req.originalUrl, {
        method: req.method,
        headers,
        body: ["GET", "HEAD"].includes(req.method) ? undefined : req,
        duplex: "half",
      } as RequestInit);

      const contentType = response.headers.get("content-type");
      if (contentType) {
        res.setHeader("content-type", contentType);
      }

      res
        .status(response.status)
        .send(Buffer.from(await response.arrayBuffer()));
    } catch {
      res.status(502).json({ message: "Service unavailable" });
    }
  };
