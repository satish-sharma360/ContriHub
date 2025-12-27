import type { Request, Response } from "express";
import { RepositoryModel } from "../model/Repository.model";
import IssueService from "../services/issue.service";

export class IssueController {
  public static async fetchForRepo(req: Request, res: Response): Promise<void> {
    const { repoId } = req.params;

    const repo = await RepositoryModel.findById(repoId);

    if (!repo) {
      res.status(404).json({ message: "Repository not found" });
      return;
    }

    const issue = await IssueService.fetchAndStoreIssues(repo)

    res.status(200).json({issue})
  }
}

export default IssueController;
