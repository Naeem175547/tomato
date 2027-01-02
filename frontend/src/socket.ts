import { io } from "socket.io-client";
import { realtimeUrl } from "./config.ts";

export const socket = io(realtimeUrl, {
  autoConnect: false,
  auth: (cb) => cb({ token: localStorage.getItem("token") }),
});

socket.on("connect_error", (err) => {
  console.warn("Realtime connection failed:", err.message);
});
