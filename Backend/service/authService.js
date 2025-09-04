import constant from "../utils/constant.js";
import { ALL_ROLES } from "../utils/roles.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/envConstants.js";

class authService {
  constructor(authDao) {
    this.authDao = authDao;
  }

  async register(req, res) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        return res
          .status(constant.BAD_REQUEST)
          .send({ success: false, message: constant.INPUTMISSING });
      }

      if (!ALL_ROLES.includes(role)) {
        return res
          .status(constant.BAD_REQUEST)
          .send({ success: false, message: "Invalid role provided." });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(constant.BAD_REQUEST)
          .send({ success: false, message: constant.USEREXIST });
      }

      const hashedPassword = await bcrypt.hash(password, constant.SALTROUND);

      let newUser = new User({
        name,
        email,
        password: hashedPassword,
        role,
      });

      newUser = await newUser.save();

      newUser = {
        Id: newUser._id,
        Name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      };

      return res.status(constant.DATA_CREATE_CODE).send({
        success: true,
        message: constant.SUCCESSCREATE,
        data: newUser,
      });
    } catch (error) {
      console.log(error);
      res.status(constant.ERR_CODE).json({ message: constant.SERVERERROR });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(constant.BAD_REQUEST).send({
          success: false,
          message: constant.INPUTMISSING,
        });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(constant.BAD_REQUEST).send({
          success: false,
          message: constant.NOTEXIST,
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res
          .status(constant.BAD_REQUEST)
          .send({ success: false, message: constant.VALIDPASSWORD });
      }
      const payload = {
        id: user._id,
        email: user.email,
      };

      const accessToken = jwt.sign(payload, env.JWT_SECRET, {
        expiresIn: "1hr",
      });

      return res.status(constant.SUCCESS_CODE).send({
        success: true,
        message: constant.LOGINSUCCESS,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        token: accessToken,
      });
    } catch (error) {
      console.log(error);
      res.status(constant.ERR_CODE).json({ message: constant.SERVERERROR });
    }
  }
}

export default authService;
