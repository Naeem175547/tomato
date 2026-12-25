export interface TokenUser {
  id: number;
  role: string | null;
}

declare global {
  namespace Express {
    interface Response {
      user?: TokenUser;
    }
  }
}
