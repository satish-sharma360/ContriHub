import { ContributionModel } from "../model/Contribution.model";

export class ContributionService{

    public static async addContribution(userId:string,repoName:string, language:string){
        return ContributionModel.create({
            userId,
            repoName,
            language
        })
    }

    public static async getUserStats(userId:string){
        const total = await ContributionModel.countDocuments({userId})

        const activeDays = await ContributionModel.distinct("date",{userId})

        return {
            totalContributions :total,
            activeDays : activeDays.length
        }
    }
}