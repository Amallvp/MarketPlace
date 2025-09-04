import express from "express";
import authContainer from "../container/authContainer.js";

const { authController } = authContainer.cradle;

const router = express.Router();

router.route("/register").post(authController.register.bind(authController));
router.route("/login").post(authController.Login.bind(authController));

export default router;
