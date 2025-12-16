import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";

export const AuthRoutes  = Router()

AuthRoutes.post('github',AuthController.githubLogin)