import { Router } from "express";
import { ContributionController } from "../controllers/contribution.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

export const ContributionRoutes = Router()

ContributionRoutes.get("/stats", AuthMiddlaware.verifyToken ,ContributionController.stats)  // i have to middleware here later Authmiddlaware.verifyToken