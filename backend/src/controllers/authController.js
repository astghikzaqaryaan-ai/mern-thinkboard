import { verifyMail } from "../emailVerify/verifyMail.js";
import { AccessToken, RefreshToken } from "../utils/tokens.js";
import User from "../model/userModel.js";
import jwt from "jsonwebtoken";
import { Session } from "../model/sessionModel.js";
import bcrypt from "bcrypt";
import { sendOtpMail } from "../emailVerify/sendOtpMail.js";

//login user
export async function loginUser(req, res) {
  const { email, password } = req.body

  try {
    const user = await User.login(email, password)

    if (user.isVerified !== true) {
      return res.status(403).json({
        error: 'account_not_verified',
        success: false,
        message: "Verify your account then login"
      });
    }

    // check for existing session and delete it
    const existingSession = await Session.findOne({ userId: user._id });
    if (existingSession) {
      await Session.deleteOne({ userId: user._id })
    }

    //create a new session
    await Session.create({ userId: user._id })


    // generate tokens(comes from utils)
    const accessToken = AccessToken(user);
    const refreshToken = RefreshToken(user);

    // save refresh token in DB for logout/invalidation
    user.refreshToken = refreshToken;
    user.isLoggedIn = true;
    await user.save();


    // send refresh token as httpOnly cookie
    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "None",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });


    // send access token and user info to client
    res.status(200).json({
      success: true,
      message: `Welcome back ${user.name}`,
      accessToken,
      user: {
        name: user.name,
        id: user._id,
        email: user.email,
        roles: user.roles,
        isVerified: user.isVerified,
        isLoggedIn: user.isLoggedIn,
      },
    });

  } catch (error) {
    res.status(400).json({ error: error.message })
  }

}

//signup user
export async function signupUser(req, res) {
  const { name, email, password, roles } = req.body

  try {
    const user = await User.signup(name, email, password, roles)


    //verify email
    const token = jwt.sign({ id: user._id }, process.env.SECRET, { expiresIn: "10m" })
    verifyMail(token, email)
    user.token = token;
    await user.save();


    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        roles: user.roles,
        isVerified: user.isVerified,
        token: user.token,
      },
    });


  } catch (error) {
    console.log("Signup error:", error.message);

    if (error.code) {
      return res.status(400).json({
        errors: { email: error.code }
      });
    }

    return res.status(400).json({
      errors: { general: error.message || "signup_failed" }
    });
  }

}

//verificationMail
export const verification = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token is missing or invalid"
      })
    }

    const token = authHeader.split(" ")[1]

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET)
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(400).json({
          success: false,
          message: "The registration token has expired"
        })
      }
      return res.status(400).json({
        success: false,
        message: "Token verification failed"
      })
    }
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }

    user.token = null
    user.isVerified = true
    await user.save()

    return res.status(200).json({
      success: true,
      message: "Email verified successfully"
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

//forgot password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = await bcrypt.hash(otp, 10);
    const expiry = new Date(Date.now() + 10 * 60 * 1000)

    user.otp = hashedOtp;
    user.otpExpiry = expiry;
    await user.save()
    await sendOtpMail(email, otp)
    return res.status(200).json({
      success: true,
      message: "Otp send succesfully"
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

//verify otp 
export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  if (!otp) {
    return res.status(400).json({
      success: false,
      message: "OTP required"
    })
  }

  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }
    if (!user.otp || !user.otpExpiry) {
      return res.status(400).json({
        success: false,
        message: "OTP not generated or already verified"
      })
    }
    if (user.otpExpiry < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one"
      })
    }
    // Compare hashed OTP
    const isMatch = await bcrypt.compare(otp, user.otp);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP"
      });
    }
    // Clear OTP
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
}

//change password 
export const changePassword = async (req, res) => {
  const { email, newPassword, confirmPassword } = req.body;

  if (!newPassword || !confirmPassword)
    return res.status(400).json({
      succes: false,
      message: "All fields are required"
    })

  if (newPassword !== confirmPassword) {
    return res.status(400).json({
      succes: false,
      message: "Passwords do not match"
    })
  }

  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({
        succes: false,
        message: "User not found"
      })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    user.password = hashedPassword
    await user.save()

    return res.status(200).json({
      succes: true,
      message: "Password changed succesfully"
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
}