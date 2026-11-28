import { Router } from "express";
import { changePassword, sendOtp, verifyOtp } from "../controllers/forgotPasswordController.js";

const router = Router();

router.route("/send-otp").post(sendOtp);
router.route("/verify-otp").post(verifyOtp);
router.route("/change-password").post(changePassword);


export default router;