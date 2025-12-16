import mongoose, { mongo, Schema } from "mongoose";

export interface IUser {
  githubId: string;
  username: string;
  avatarUrl: string;
  email?: string;
}

const UserSchema = new Schema<IUser>({
    githubId:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true
    },
    avatarUrl:{
        type:String,
        required:true
    },
    email:{
        type:String
    }
},{timestamps:true})

export const UserModel = mongoose.model<IUser>("User",UserSchema)