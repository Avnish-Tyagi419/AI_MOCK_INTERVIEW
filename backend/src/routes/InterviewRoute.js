import { Router } from "express";
import { analyseQuestion, interview, overallFeedback } from "../controllers/InterviewController.js";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() })

const router = Router();

router.route("/").post(verifyToken, interview);
router.route("/analyseQuestion/:interviewId").post(verifyToken, upload.single("answerVideo"), analyseQuestion);
router.route("/overallFeedback/:interviewId").post(verifyToken, overallFeedback);

export default router;