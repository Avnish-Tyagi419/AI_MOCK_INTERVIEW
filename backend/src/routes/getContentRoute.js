import { Router } from "express";
import verifyToken from "../middlewares/verifyTokenMiddleware.js";
import { getDashboardData, getHistory } from "../controllers/getContent.controller.js";

const router = Router();

router.route("/getHistory").get(verifyToken, getHistory);
router.route("/getDashboardData").get(verifyToken, getDashboardData);

export default router;