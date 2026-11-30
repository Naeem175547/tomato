import type { Request } from "express";
import type { Role } from "../../users/types/user.types.js";

export interface TokenUser {
  id: number;
  name: string;
  email: string;
  image: string;
  role: Role | null;
}

export interface JwtPayload {
  user: TokenUser;
}

export interface AuthenticatedRequest extends Request {
  user: TokenUser;
}
