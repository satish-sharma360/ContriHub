import { Router } from "express";
import GitHubController from "../controllers/github.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

export const GitHubRoutes = Router();

GitHubRoutes.post("/contents", AuthMiddlaware.verifyToken, GitHubController.putFile);
GitHubRoutes.get("/pull-status", AuthMiddlaware.verifyToken, GitHubController.getPullStatus);

export default GitHubRoutes;
