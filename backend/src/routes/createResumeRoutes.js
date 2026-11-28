import { Router } from "express";;
import { getResume, improveText, saveResume } from "../controllers/createResumeControllers.js";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";

const router = Router();

router.route("/").get(verifyToken, getResume);
router.route("/save").post(verifyToken, saveResume);
router.route("/improve").post(verifyToken, improveText);

export default router;