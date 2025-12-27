import type { Request, Response } from "express";
import AIService from "../services/ai.service";
import { UserModel } from "../model/User.model";

export class AIController {
  public static async explain(req: Request, res: Response): Promise<void> {
    const userId = req.userId as string;
    const { code, context } = req.body;

    if (!code && !context) {
      res.status(400).json({ message: "code or context is required" });
      return;
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const used = user.aiUsageCount || 0;
    const MAX = Number(process.env.AI_MAX_USAGE || 3);

    if (used >= MAX) {
      res.status(403).json({ message: "AI usage limit reached" });
      return;
    }

    const prompt = `Repository context:\n${context || ''}\n\nCode:\n${code}\n\nPlease explain the problems, root causes, and step-by-step guidance (no code patches).`;

    try {
      const explanation = await AIService.explainCode(prompt);
      user.aiUsageCount = used + 1;
      await user.save();

      res.status(200).json({ explanation, remaining: Math.max(0, MAX - (used + 1)) });
    } catch (err: any) {
      console.error(err?.data || err?.response?.data || err.message || err);
      const status = err?.status || err?.response?.status || 502;
      const detail = err?.data || err?.response?.data || { message: err?.message || String(err) };
      res.status(status).json({ message: "AI service failed", detail });
    }
  }
}

export default AIController;
