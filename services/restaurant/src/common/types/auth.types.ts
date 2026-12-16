import type { Request } from 'express';

export type Role = 'customer' | 'rider' | 'seller' | 'admin';

export interface TokenUser {
  id: number;
  role: Role | null;
}

export interface JwtPayload {
  user: TokenUser;
}

export interface AuthenticatedRequest extends Request {
  user: TokenUser;
}
