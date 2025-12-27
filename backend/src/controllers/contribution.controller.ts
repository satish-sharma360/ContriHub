import type { Request, Response } from "express";
import ContributionService from "../services/contribution.service";

export class ContributionController{
    public static async stats(req:Request ,res:Response):Promise<void>{
        const userId = req.userId as string; // from auth middlaware

        const stats = await ContributionService.getUserStats(userId)

        res.status(200).json(stats)
    }

    public static async add(req:Request ,res:Response):Promise<void>{
        const userId = req.userId as string;
        const { repoName, language, prUrl, prState } = req.body;

        if (!repoName) {
            res.status(400).json({ message: 'repoName is required' });
            return;
        }

        const contribution = await ContributionService.addContribution(userId, repoName, language || 'unknown')

        // attach PR info if provided
        if (prUrl || prState) {
            contribution.prUrl = prUrl;
            contribution.prState = prState;
            await contribution.save();
        }

        res.status(201).json(contribution)
    }

    public static async myContributions(req:Request, res:Response):Promise<void>{
        const userId = req.userId as string;
        const list = await ContributionService.getUserContributions(userId);
        res.status(200).json(list);
    }
}

export default ContributionController;
