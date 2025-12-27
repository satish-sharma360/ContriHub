import type { Request, Response } from "express";
import { UserModel } from "../model/User.model";

export class UserController {
  public static async me(req: Request, res: Response): Promise<void> {
    const userId = req.userId as string;

    const user = await UserModel.findById(userId).select("githubId username avatarUrl email aiUsageCount");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user);
  }
}

export default UserController;
