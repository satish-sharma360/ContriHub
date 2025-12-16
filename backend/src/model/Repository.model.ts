import mongoose, { Schema } from "mongoose";
import type { Document } from "mongoose";

export interface IRepository extends Document {
  githubRepoId: number;
  name: string;
  fullName: string;
  description?: string;
  language: string;
  stars: number;
  forks: number;
  openIssuesCount: number;
  repoUrl: string;
  owner: string;
}

const RepositorySchema = new Schema<IRepository>({
  githubRepoId: {
    type: Number,
    required:true,
    unique:true
  },
  name:{
    type:String,
    required:true
  },
  fullName:{
    type:String,
    required:true
  },
  description:{
    type:String
  },
  language:{
    type:String,
    required:true
  },
  stars:{
    type:Number,
    required:true
  },
  forks:{
    type:Number,
    required:true
  },
  openIssuesCount:{
    type:Number,
    required:true
  },
  repoUrl:{
    type:String,
    required:true
  },
  owner:{
    type:String,
    required:true
  }
},{timestamps:true});

export const RepositoryModel = mongoose.model<IRepository>("Repository",RepositorySchema)
