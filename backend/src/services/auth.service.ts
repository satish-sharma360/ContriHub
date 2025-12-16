import axios from "axios";
import { UserModel } from "../model/User.model";
import * as jwt from 'jsonwebtoken'

export class AuthService{
    public static async githubLogin(code:string):Promise<string>{
        const tokenResponse = await axios.post("https://github.com/login/oauth/access_token",
            {
                client_id:process.env.GITHUB_CLIENT_ID,
                client_secret:process.env.GITHUB_CLIENT_SECRET,
                code
            },
            {
                headers:{Accept:'application/json'}
            }
        );

        const accesstoken:string = tokenResponse.data.access_token;

        // fetch user info
        const userResponse = await axios.get("https://api.github.com/user",{
            headers:{Authorization:`Bearer ${accesstoken}`}
        })

        const githubUser = userResponse.data

        // save or update User
        const user = await UserModel.findOneAndUpdate({githubId:githubUser.id},
            {
                githubId:githubUser.id,
                username:githubUser.login,
                avatarUrl:githubUser.avatar_url,
                email:githubUser.email
            },{upsert:true ,new:true}
        )

        if (!user) {
            throw new Error('Failed to create or fetch user from database')
        }

        // generate JWT (ensure required values are present and typed)

        const secret = process.env.JWT_SECRET
        const expiresIn = process.env.JWT_EXPIRES_IN ?? '1h'

        const token = await (jwt as any).sign(
            { userId: user._id.toString() },
            secret,
            { expiresIn }
        )

        return token
    }
}