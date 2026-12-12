import express from "express";
import type { Router } from "express";
import AuthenticationController from "./controller.js";

const authenticationController = new AuthenticationController();
export const authRouter: Router = express.Router();

authRouter.post(
  "/sign-up",
  AuthenticationController.handleSignup.bind(authenticationController),
);

authRouter.post(
  "/sign-in",
  AuthenticationController.handleSignin.bind(authenticationController),
);
 