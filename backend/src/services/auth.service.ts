import axios from "axios";
import jwt from "jsonwebtoken";
import {UserModel} from "../model/User.model";

export class AuthService {
  public static async githubLogin(code: string): Promise<string> {
    // 1️⃣ Exchange code → access token
    const tokenResponse = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      {
        headers: { Accept: "application/json" },
      }
    );

    const accessToken: string = tokenResponse.data.access_token;

    // 2️⃣ Fetch GitHub user info
    const userResponse = await axios.get("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const githubUser = userResponse.data;

    // 3️⃣ Save or update user and persist GitHub access token for later GitHub operations
    const user = await UserModel.findOneAndUpdate(
      { githubId: githubUser.id },
      {
        githubId: githubUser.id,
        username: githubUser.login,
        avatarUrl: githubUser.avatar_url,
        email: githubUser.email,
        githubAccessToken: accessToken,
      },
      { upsert: true, new: true }
    );

    if (!user) {
      throw new Error("Failed to create or fetch user");
    }

    // 4️⃣ Generate JWT
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      { userId: user._id.toString() },
      secret,
      { expiresIn: "1h" }
    );

    return token;
  }
}
