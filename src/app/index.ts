import express from "express";
import type { Application } from "express";

export function createServerApplication(): Application {
  const app = express();

  // Middleware

  // Routes

  app.get("/", (req, res) => {
    return res.json({message: "Welcome to chaicode auth service!"})
  })

  return app;
}
