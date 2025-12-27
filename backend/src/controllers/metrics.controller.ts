import type { Request, Response } from "express";
import { UserModel } from "../model/User.model";

export class MetricsController {
  public static async summary(req: Request, res: Response): Promise<void> {
    try {
      const users = await UserModel.countDocuments();
      res.status(200).json({ users });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  }
}

export default MetricsController;
