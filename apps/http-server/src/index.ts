import express, { Request, Response } from "express";
import { client } from "@repo/db";

const app = express();
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "this is http server",
  });
});

app.post("/signup", async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }


  const user = await client.user.create({
    data: {
      username,
      password
    },
  });

  res.status(201).json({
    message: "Signed up successfully",
    id: user.id,
  });
});

app.listen(8081, () => {
  console.log("HTTP server running on port 8081");
});
