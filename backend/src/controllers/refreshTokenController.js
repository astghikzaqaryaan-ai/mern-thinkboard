import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const handleRefreshToken = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(401);
  const refreshToken = cookies.jwt;

  try {
    const user = await User.findOne({ refreshToken });
    if (!user) return res.status(403).json({ error: "forbidden", message: "Forbidden" });

    jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET,
      async (err, decoded) => {
        if (err || user._id.toString() !== decoded.id)
          return res.status(403).json({ error: "forbidden", message: "Forbidden" });

        const accessToken = jwt.sign(
          {
            UserInfo: {
              id: user._id,
              email: user.email,
              roles: user.roles
            }
          },
          process.env.ACCESS_TOKEN_SECRET,
          { expiresIn: "15m" }
        );


        // // Optionally rotate refresh token

        // const newRefreshToken = jwt.sign(
        //   { id: user._id },
        //   process.env.REFRESH_TOKEN_SECRET,
        //   { expiresIn: "7d" }
        // );
        // user.refreshToken = newRefreshToken;
        // await user.save();

        res.cookie("jwt", refreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "None",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.json({
          accessToken,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            roles: user.roles,
            isVerified: user.isVerified,
            isLoggedIn: user.isLoggedIn
          }
        });

      });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
