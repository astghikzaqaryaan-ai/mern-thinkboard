import jwt from "jsonwebtoken";

export const AccessToken = (user) => {
  return jwt.sign(
    {
      UserInfo: {
        id: user._id,        
        roles: user.roles   
      }
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );
};

export const RefreshToken = (user) => {
  return jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" }
  );  
};