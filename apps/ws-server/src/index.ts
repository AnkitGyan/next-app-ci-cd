import { WebSocketServer } from "ws";
import { client } from "@repo/db";

const wss = new WebSocketServer({ port: 8082 });

wss.on("connection", async (ws) => {
  console.log("Client connected");

  try {
    const username = `user_${Math.random().toString(36).slice(2, 8)}`;
    const password = Math.random().toString(36).slice(2, 10);

    const user = await client.user.create({
      data: {
        username,
        password,
      },
    });

    ws.send(
      JSON.stringify({
        message: "User created",
        user,
      })
    );
  } catch (error) {
    console.error("DB error:", error);

    ws.send(
      JSON.stringify({
        message: "Error creating user",
      })
    );
  }
});
