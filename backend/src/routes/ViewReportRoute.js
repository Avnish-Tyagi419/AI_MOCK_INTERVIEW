import { Router } from "express";
import viewReport from "../controllers/ViewReportController.js";

const router = Router();

router.route("/:interviewId").get(viewReport);

export default router;