import cron from "node-cron"
import { RepositoryModel } from "../model/Repository.model"
import { IssueService } from "../services/issue.service";

export class GitHubsyncCron{
    public static start():void{
        cron.schedule("0 */6 * * *",async()=>{
            console.log("🔄 GitHub Sync Started")

            const repos = await RepositoryModel.find();

            for(const repo of repos){
                await IssueService.fetchAndStoreIssues(repo)
            }

            console.log("✅ GitHub sync Completed")
        })
    }
}