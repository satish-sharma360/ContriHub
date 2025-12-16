import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export class AuthMiddlaware {
  public static async verifyToken(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({ message: "No token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = await jwt.verify(token, process.env.JWT_SECRET as string) as {
        userId: string;
      };
      req.userId = decoded.userId;
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid token" });
    }
  }
}
