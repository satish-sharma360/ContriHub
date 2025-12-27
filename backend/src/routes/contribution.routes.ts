import { Router } from "express";
import { ContributionController } from "../controllers/contribution.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

export const ContributionRoutes = Router()

ContributionRoutes.get("/stats", AuthMiddlaware.verifyToken ,ContributionController.stats)
ContributionRoutes.post("/", AuthMiddlaware.verifyToken, ContributionController.add)
ContributionRoutes.get("/my", AuthMiddlaware.verifyToken, ContributionController.myContributions)