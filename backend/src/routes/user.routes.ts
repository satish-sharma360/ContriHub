import { Router } from "express";
import UserController from "../controllers/user.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

export const UserRoutes = Router();

UserRoutes.get("/me", AuthMiddlaware.verifyToken, UserController.me);
