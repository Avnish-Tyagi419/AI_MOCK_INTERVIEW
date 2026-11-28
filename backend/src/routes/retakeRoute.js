import { Router } from "express";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";
import retake from "../controllers/retakeController.js";

const router = Router();

router.route("/:interviewId").get(verifyToken, retake);

export default router