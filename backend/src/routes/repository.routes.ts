import { Router } from "express";
import { RepositoryController } from "../controllers/repository.controller";

export const RepositoryRoutes   = Router()

RepositoryRoutes .post('/', RepositoryController.fetch)