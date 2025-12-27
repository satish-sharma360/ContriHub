import { Router } from "express";
import AIController from "../controllers/ai.controller";
import { AuthMiddlaware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/explain", AuthMiddlaware.verifyToken, AIController.explain);

export default router;
