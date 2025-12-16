import rateLimit from "express-rate-limit";

export const ApiRateLimiter = rateLimit({
    windowMs : 15 * 60 * 1000, // 15 minutes
    max:100,
    message:{
        message:"Too many requests , please try again later"
    }
})