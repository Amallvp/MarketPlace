import JWT from "jsonwebtoken";
import User from "../models/userModel.js";
import  constant  from "../utils/constant.js";
import { env } from "../config/envConstants.js";
import dotenv from "dotenv";
dotenv.config();

export const protect = async (req, res, next) => {
  let token;
  if (!req.headers.authorization) {
    return res
      .status(constant.AUTH_CODE)
      .json({ success: false, message: constant.MISSINGTOKEN });
  }
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = JWT.verify(token, env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
      next();
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res
          .status(constant.AUTH_CODE)
          .json({ message: constant.EXPIREDTOKEN });
      }
    }
  }

  if (!token) {
    return res
      .status(constant.AUTH_CODE)
      .json({ message: constant.MISSINGTOKEN });
  }
};
