import express from "express"
const router = express.Router()
import { signupUser, loginUser, verification, forgotPassword, verifyOTP, changePassword } from '../controllers/authController.js';
import { signupRateLimiter, loginRateLimiter } from "../middleware/rateLimiter.js"
import { sanitizeBody } from "../middleware/sanitizeBody.js";
import { userSchema, loginSchema, forgotPasswordSchema, verifyOtpSchema, changePasswordSchema, validateUser } from "../validators/userValidate.js";
import { handleLogout } from "../controllers/logoutController.js";
import { handleRefreshToken } from "../controllers/refreshTokenController.js";


router.post(
    '/login',
    sanitizeBody,
    loginRateLimiter,
    validateUser(loginSchema),
    loginUser)

router.post(
    '/signup',
    sanitizeBody,
    signupRateLimiter,
    validateUser(userSchema),
    signupUser)

router.post('/verify', verification)
router.post('/logout', handleLogout)
router.get('/refresh', handleRefreshToken)

router.post('/forgot-password',
    sanitizeBody,
    validateUser(forgotPasswordSchema),
    forgotPassword)

router.post('/verify-otp/:email',
    sanitizeBody,
    validateUser(verifyOtpSchema),
    verifyOTP)

router.post('/change-password/:email',
    sanitizeBody,
    validateUser(changePasswordSchema),
    changePassword)

export default router