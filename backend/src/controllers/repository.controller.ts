import type { Request, Response } from "express";
import { RepositoryService } from "../services/repository.service";

export class RepositoryController {
  public static async fetch(
    req: Request,
    res: Response
  ): Promise<void> {
    const { language, level } = req.query;

    // 🔹 Basic validation
    if (!language || !level) {
      res.status(400).json({
        message: "language and level are required"
      });
      return;
    }

    const result = await RepositoryService.getRepositories({
      language: language as string,
      level: level as "beginner" | "intermediate" | "advanced"
    });

    res.status(200).json({
      source: result.source,
      count: result.data.length,
      repositories: result.data
    });
  }
}
