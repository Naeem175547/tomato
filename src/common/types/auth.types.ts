import type { Request } from "express";

export interface JwtPayload {
  user_id: string;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}
