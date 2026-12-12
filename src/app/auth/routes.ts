import express from "express";
import type { Router } from "express";
import AuthenticationController from "./controller.js";
import {
  authenticationMiddleware,
  restrictedAuthentication,
} from "../middlewares/auth-middleware.js";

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

authRouter.get(
  "/me",
  authenticationMiddleware(),
  restrictedAuthentication(),
  AuthenticationController.getMe.bind(authenticationController),
);
