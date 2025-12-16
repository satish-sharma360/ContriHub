import { Router } from "express";
import { IssueController } from "../controllers/issue.controller";

export const IssueRoutes = Router()

IssueRoutes.get("/:repoId",IssueController.fetchForRepo)