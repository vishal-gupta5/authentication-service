import express from "express";
import type { Express } from "express";
import { authRouter } from "./auth/routes.js";

export function createServerApplication(): Express {
  const app = express();

  // Middleware
  app.use(express.json());

  // Routes
  app.use("/auth", authRouter);

  app.get("/", (req, res) => {
    return res.json({ message: "Welcome to chaicode auth service!" });
  });

  return app;
}
