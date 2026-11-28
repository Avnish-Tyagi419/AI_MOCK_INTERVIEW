import { Router } from "express";
import { googleAuth, login, signup } from "../controllers/authControllers.js";

const router = Router();

router.route("/login").post(login);
router.route("/signup").post(signup);
router.route("/googleAuth").post(googleAuth);


export default router;