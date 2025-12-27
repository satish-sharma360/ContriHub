import { Router } from "express";
import MetricsController from "../controllers/metrics.controller";

export const MetricsRoutes = Router();

MetricsRoutes.get("/summary", MetricsController.summary);

export default MetricsRoutes;
