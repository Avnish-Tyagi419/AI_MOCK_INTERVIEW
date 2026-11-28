import { Router } from "express";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";
import { getProfile, updateProfile } from "../controllers/getProfile.controller.js";

const router = Router();

router.route("/").get(verifyToken, getProfile);
router.route("/").patch(verifyToken, updateProfile);

export default router;