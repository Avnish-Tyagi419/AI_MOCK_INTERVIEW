import { Router } from "express";
import multer from "multer";
import { resumeAnalysis } from "../controllers/ResumeAnalysisController.js";
import { interview } from "../controllers/InterviewController.js";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";
const router = Router();

const upload = multer({ storage: multer.memoryStorage() });

router.route("/upload").post(verifyToken, upload.fields([
    { name: "Resume", maxCount: 1 },
    { name: "JD", maxCount: 1 }
]), resumeAnalysis);

export default router;