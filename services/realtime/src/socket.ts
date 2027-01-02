import type { Server as HttpServer } from "node:http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";

interface TokenUser {
  id: number;
  role: string | null;
}

interface JwtPayload {
  user: TokenUser;
}
export let io: Server;
export const initSocket = (httpServer: HttpServer) => {
  io = new Server(httpServer, {
    cors: { origin: process.env.FRONTEND_URL?.split(",") },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (typeof token !== "string") {
      next(new Error("Please Login - No token"));
      return;
    }

    try {
      const payload = jwt.verify(
        token,
        process.env.JWT_SEC as string,
      ) as JwtPayload;
      socket.data.user = payload.user;
      next();
    } catch {
      next(new Error("Please Login - Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.data.user as TokenUser;
    const room = `user:${user.id}`;
    socket.join(room);
    console.log(`Socket ${socket.id} connected, joined ${room}`);
    socket.on("disconnect", () => {
      console.log(`Socket ${socket.id} disconnected from ${room}`);
    });
  });
};
