import mongoose, { Schema } from "mongoose";

export interface IContribution {
  userId: mongoose.Types.ObjectId;
  repoName: string;
  language: string;
  date: Date;
}

const ContributionSchema = new Schema<IContribution>({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    repoName:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})

export const ContributionModel = mongoose.model<IContribution>("Contribution",ContributionSchema)