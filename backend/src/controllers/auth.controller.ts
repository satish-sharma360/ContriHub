import type {Request , Response} from 'express'
import {AuthService} from '../services/auth.service';

export class AuthController{

    public static async githubLogin(req:Request , res:Response):Promise<void>{
        const {code} = req.body;

        const token = await AuthService.githubLogin(code)
        res.status(200).json({token})
    }
}

export default AuthController;