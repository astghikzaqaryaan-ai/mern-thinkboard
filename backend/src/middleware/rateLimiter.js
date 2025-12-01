import {ratelimit,loginLimiter,signupLimiter} from "../config/upstash.js";

export const rateLimiter = async (req, res, next) => {
   try {
      const key = req.user?.id || req.ip;
      const { success } = await ratelimit.limit(key);

      if (!success) {
         return res.status(429).json({ message: "too_many_requests" })
      }
      next();
   } catch (error) {
      console.log("Rate limit error", error);
      next(error);
   }
}

export const signupRateLimiter = async (req, res, next) => {
  try {
    const key = req.ip;
    const { success } = await signupLimiter.limit(key);
    if (!success) return res.status(429).json({ message: "too_many_singup_requests"});
    next();
  } catch (err) {
    console.error("Signup rate limit error", err);
    next(err);
  }

};

export const loginRateLimiter = async (req, res, next) => {
  try {
    const key = req.ip;
    const { success } = await loginLimiter.limit(key);
    if (!success) return res.status(429).json({ message: "too_many_login_requests" });
    next();
  } catch (err) {
    console.error("Login rate limit error", err);
    next(err);
  }
};