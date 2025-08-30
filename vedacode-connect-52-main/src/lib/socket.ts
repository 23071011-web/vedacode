import { io } from "socket.io-client";

export const socket = io("https://shortly-tires-put-resorts.trycloudflare.com", {
  transports: ["websocket"],
  withCredentials: true,
});
