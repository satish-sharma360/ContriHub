import type { Request, Response } from "express";
import GitHubService from "../services/github.service";

export class GitHubController {
  public static async putFile(req: Request, res: Response): Promise<void> {
    const userId = req.userId as string;
    const { fullName, path, message, content, branch } = req.body;

    if (!fullName || !path || !message || !content) {
      res.status(400).json({ message: "fullName, path, message and content are required" });
      return;
    }

    try {
      const result = await GitHubService.createOrUpdateFile(userId, fullName, path, message, content, branch);
      // If result includes pull_request, return it explicitly
      if (result && result.pull_request) {
        res.status(200).json({ pull_request: result.pull_request });
        return;
      }

      res.status(200).json(result);
    } catch (err: any) {
      console.error(err?.data || err?.response?.data || err.message || err);
      const status = err?.status || err?.response?.status || 500;
      const detail = err?.data || err?.response?.data || { message: err?.message || String(err) };
      res.status(status).json({ message: "Failed to write file to GitHub", detail });
    }
  }

  public static async getPullStatus(req: Request, res: Response): Promise<void> {
    const userId = req.userId as string;
    const { fullName, number } = req.query as any;

    if (!fullName || !number) {
      res.status(400).json({ message: 'fullName and number are required' });
      return;
    }

    try {
      const [owner, repo] = (fullName as string).split('/');
      const result = await GitHubService.getPullStatus(userId, owner, repo, Number(number));
      res.status(200).json(result);
    } catch (err: any) {
      console.error(err?.data || err?.response?.data || err.message || err);
      const status = err?.status || err?.response?.status || 500;
      const detail = err?.data || err?.response?.data || { message: err?.message || String(err) };
      res.status(status).json({ message: 'Failed to fetch pull status', detail });
    }
  }
}

export default GitHubController;
