import express, { Request, Response } from "express";
import cors from "cors";

import { AuthRoutes } from "./routes/auth.routes";
import { RepositoryRoutes } from "./routes/repository.routes";
import { IssueRoutes } from "./routes/issue.routes";
import { ContributionRoutes } from "./routes/contribution.routes";
import { ApiRateLimiter } from "./middlewares/rateLimit.middleware";
import { PullRequestRoutes } from "./routes/pullRequest.routes";

export class App {
  public app = express();

  constructor() {
    this.initializeMiddlewares();
    this.initializeRoutes();
  }

  private initializeMiddlewares(): void {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(ApiRateLimiter)
  }

  private initializeRoutes(): void {
    this.app.use("/api/auth", AuthRoutes);
    this.app.use("/api/repositories", RepositoryRoutes);
    this.app.use("/api/issues", IssueRoutes);
    this.app.use("/api/contributions", ContributionRoutes);
    this.app.use("/api/pull-requests", PullRequestRoutes);

  }
}
