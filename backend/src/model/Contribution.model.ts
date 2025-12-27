import mongoose, { Schema } from "mongoose";

export interface IContribution {
  userId: mongoose.Types.ObjectId;
  repoName: string;
  language: string;
  date: Date;
    prUrl?: string;
    prState?: string;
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
    prUrl:{
        type:String,
        required:false
    },
    prState:{
        type:String,
        required:false
    },
    date:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})

export const ContributionModel = mongoose.model<IContribution>("Contribution",ContributionSchema)