import mongoose, { Schema } from "mongoose";

export interface IIssue {
  githubIssueId: number;
  title: string;
  body?: string;
  state: "open" | "closed";
  labels: string[];
  repoId: mongoose.Types.ObjectId;
  issueUrl: string;
}

const IssueSchema = new Schema<IIssue>({
    githubIssueId:{
        type:Number,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
    },
    state:{
        type:String,
        enum:["open","closed"],
        required:true
    },
    labels:{
        type:[String],
        default:[]
    },
    repoId:{
        type:Schema.Types.ObjectId,
        ref:'Repository',
        required:true
    },
    issueUrl:{
        type:String,
        required:true
    }
},{timestamps:true})

export const IssueModel = mongoose.model<IIssue>("Issue",IssueSchema)
