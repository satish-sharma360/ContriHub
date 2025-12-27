import type { Request, Response } from "express";
import PullRequestService from "../services/pullRequest.service";

export class PullRequestController{
    public static async create(req:Request , res:Response):Promise<void>{
        const {owner , repo , title ,body , head , base } = req.body;

        const githubToken = req.headers["x-github-token"] as string;

        const pr = await PullRequestService.createPR(
            githubToken,
            owner,
            repo,
            title,
            body,
            head,
            base || "main"
        );

        res.status(201).json(pr)
    }
}

export default PullRequestController;