import User from "../model/userModel.js";

export const handleLogout = async (req, res) => {
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) {
      // always clear cookie, even if not found
      res.clearCookie("jwt", {
        httpOnly: true,
        secure: false, // must be false on localhost
        sameSite: "Lax",
        path: "/",     // ✅ important
      });
      return res.sendStatus(204); // nothing to clear
    }

    const refreshToken = cookies.jwt;
    const user = await User.findOne({ refreshToken });

    if (user) {
      user.refreshToken = null;
      await user.save();
    }

    // ✅ Properly clear cookie
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      path: "/", // ✅ must match set-cookie path
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.sendStatus(500);
  }
};
