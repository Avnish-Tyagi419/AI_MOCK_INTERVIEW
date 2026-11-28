import dotenv from "dotenv";
import express from "express";
import userRoute from "./src/routes/authRoutes.js";
import resumeRoute from "./src/routes/ResumeAnalysisRoute.js";
import forgotPasswordRoute from "./src/routes/forgotPasswordRoute.js";
import interviewRoute from "./src/routes/InterviewRoute.js";
import contentRoute from "./src/routes/getContentRoute.js";
import retakeRoute from "./src/routes/retakeRoute.js";
import reportRotute from "./src/routes/ViewReportRoute.js";
import profileRoute from "./src/routes/profileRoute.js";
import createResumeRoute from "./src/routes/createResumeRoutes.js";
import cors from "cors";
const app = express();

import connectDb from "./src/config/db.js";


app.use(cors({
    origin: "*",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

dotenv.config();
connectDb();

app.use("/api/users", userRoute);

app.use("/api/users/resume", resumeRoute);

app.use("/api/users/forgotPassword", forgotPasswordRoute);

app.use("/api/users/interview", interviewRoute);

app.use("/api/users/createResume", createResumeRoute);

app.use("/api/users/getContent", contentRoute);

app.use("/api/users/retake", retakeRoute);

app.use("/api/users/viewReport", reportRotute);

app.use("/api/users/getProfile", profileRoute);

app.listen(8080, () => {
    console.log("Server is listenig to the port 8080");
})