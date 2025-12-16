import { Router } from "express";
import { PullRequestController } from "../controllers/pullRequest.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

export const PullRequestRoutes = Router();

PullRequestRoutes.post(
  "/",
  AuthMiddlaware.verifyToken,
  PullRequestController.create
);
