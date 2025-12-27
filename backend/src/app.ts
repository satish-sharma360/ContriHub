import express from "express";
import cors from "cors";

import { AuthRoutes } from "./routes/auth.routes";
import { RepositoryRoutes } from "./routes/repository.routes";
import { IssueRoutes } from "./routes/issue.routes";
import { ContributionRoutes } from "./routes/contribution.routes";
import { ApiRateLimiter } from "./middlewares/rateLimit.middleware";
import { PullRequestRoutes } from "./routes/pullRequest.routes";
import { UserRoutes } from "./routes/user.routes";
import AiRoutes from "./routes/ai.routes";
import GitHubRoutes from "./routes/github.routes";
import MetricsRoutes from "./routes/metrics.routes";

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
    this.app.use("/api/users", UserRoutes);
    this.app.use("/api/github", GitHubRoutes);
    this.app.use("/api/ai", AiRoutes);
    this.app.use("/api/metrics", MetricsRoutes);
    this.app.use("/api/pull-requests", PullRequestRoutes);

  }
}


// “The repository module follows a cache-first strategy. We first query MongoDB using star-based difficulty filters. If data is unavailable, we fetch from GitHub, persist it locally, and return the response. This reduces GitHub API usage, improves performance, and supports scalability.”
