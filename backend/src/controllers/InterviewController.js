import { GoogleGenAI } from "@google/genai";

import os from "os";
import httpStatus from "http-status";
import Interview from "../models/Interview.js";
import cloudinary from "../config/cloudinary.js";
import { GoogleAIFileManager } from "@google/generative-ai/server"
import fs from "fs";

const interview = async (req, res) => {

    try {
        console.log("Data Comes::");
        const { jobRole, difficultyLevel, totalQuestions } = req.body;


        if (!jobRole || !difficultyLevel || !totalQuestions) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "All fields are required" });
        }

        console.log("Data Comes::");

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `Give only 2 question based on ${jobRole} , ${difficultyLevel} strictly in array without any extra response`

        const input = [{ type: "text", text: prompt }];

        const interactions = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input
        });


        let questions = interactions.output_text;
        questions = JSON.parse(questions);

        console.log(questions);

        const new_questions = questions.map((item, idx) => ({
            questionNumber: idx + 1,
            text: item
        }));

        const interview = await Interview.create({
            userId: req.user.id,
            role: jobRole,
            difficulty: difficultyLevel,
            questions: new_questions,
        });

        console.log(interview);



        const interviewId = interview._id;

        return res.status(200).json({ questions, interviewId, message: "Questions generated Successfully" });

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

const analyseQuestion = async (req, res) => {


    try {

        const { question, answerIsVideo, answerText } = req.body;
        const { interviewId } = req.params;
        const questionNumber = Number(req.query.q);

        if (!req.file && !answerText) {
            return res.status(400).json({ message: "Provide video answer or text answer" });
        }

        console.log("data comes");

        const prompt = `
            You are an expert technical interviewer evaluating a candidate's answer.

            Question is provided to you in text and answer may be in video format or a text based

            Evaluate the candidate's answer and respond with ONLY valid JSON in the 
            exact format below. Do not include any text before or after the JSON, 
            no markdown code fences, no explanations outside the JSON.

            {
            "actual_answer":"<provide here user answer in text all things that he said you will write here if the anser is video based otherwise do not give this field only give when the anser is in video>"
            "score": <a number between 0 and 10, based on correctness, depth, and clarity>,
            "strengths": [
                "<short point about what the candidate did well>",
                "<another strength, if applicable>"
            ],
            "weaknesses": [
                "<short point about what was missing or incorrect>",
                "<another weakness, if applicable>"
            ],
            "betterAnswer": "<a concise, ideal answer to this question, written the way a strong candidate would answer it, 2-4 sentences>"
            }

            Rules:
            - "strengths" should have 1-3 items. If the answer is completely wrong, 
            it's okay to have an empty array.
            - "weaknesses" should have 1-3 items. If the answer is perfect, it's 
            okay to have an empty array.
            - Keep each strength/weakness point short — one line, not a paragraph.
            - "betterAnswer" must be technically accurate and role-appropriate.
            - Be constructive and fair, not overly harsh or overly generous.
            `;

        let input = [{ type: "text", text: prompt }, { type: "text", text: `Question is ${question}` }];
        let answer = {};
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        if (answerIsVideo === "true") {
            const fileManager = new GoogleAIFileManager(process.env.GEMINI_API_KEY);

            const tempPath = `${os.tmpdir()}/${Date.now()}.webm`;
            fs.writeFileSync(tempPath, req.file.buffer);

            const uploadResult = await fileManager.uploadFile(tempPath, {
                mimeType: "video/webm",
                displayName: "interview-answer"
            });

            let uploadedFile = await fileManager.getFile(uploadResult.file.name);

            while (uploadedFile.state === "PROCESSING") {
                await new Promise((resolve) => {
                    setTimeout(resolve, 5000);
                });
                uploadedFile = await fileManager.getFile(uploadResult.file.name);
            }

            if (uploadedFile.state === "FAILED") {
                throw new Error("Video upload failed");
            }

            answer = {
                type: "video",
                uri: uploadedFile.uri,
                mime_type: uploadedFile.mimeType,

            }

        } else {
            answer = {
                type: "text",
                text: `Text answer is ${answerText}`
            }
        }

        input.push(answer);

        const interactions = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input,
        })

        const uploadToCloudinary = (buffer) => {
            return new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    { resource_type: "video", folder: "AI_MOCK_INTERVIEW" },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                uploadStream.end(buffer);
            });
        };

        // Use karte waqt
        let videoURL;
        if (answerIsVideo === "true") {
            const cloudinaryResult = await uploadToCloudinary(req.file.buffer);
            videoURL = cloudinaryResult.secure_url;
        }

        let data = interactions.output_text;
        data = data
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        data = JSON.parse(data);
        console.log(data);

        const video = {
            videoText: data.actual_answer,
            url: videoURL
        }

        const feedback = {
            score: data.score,
            strengths: data.strengths,
            weaknesses: data.weaknesses,
            betterAnswer: data.betterAnswer,
        }

        const updateInterview = await Interview.findOneAndUpdate({
            _id: interviewId,
            "questions.questionNumber": questionNumber,
        }, {
            $set: {
                "questions.$.answerIsVideo": answerIsVideo === "true" ? true : false,
                "questions.$.answer": answerIsVideo === "true" ? null : answerText,
                "questions.$.video": answerIsVideo === "true" ? video : null,
                "questions.$.feedback": feedback
            }
        })

        console.log(updateInterview);

        return res.status(200).json(data);

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

const overallFeedback = async (req, res) => {

    try {

        const { interviewId } = req.params;

        console.log("request comes");

        const interview = await Interview.findById(interviewId);

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const questions = interview.questions.map((item) => {
            return item.text;
        })
        const answer = interview.questions.map((item) => {
            if (item.answerIsVideo) {
                return item.video.videoText || "no answer provided";
            } else {
                return item.answer || "no answer provided";
            }
        })

        const role = interview.role;

        const prompt = `Tum ek expert Interview Evaluator AI ho. Tumhara kaam hai ek candidate ke interview performance ko evaluate karke ek structured JSON report generate karna.
 
        ### Input:
        Role: ${role}
        
        Questions & Answers:
        ${questions}
        ${answer}
        
        ### Kaam:
        1. Diye gaye role ke hisaab se sabse relevant 4 evaluation skills decide karo (dynamic honi chahiye, role ke basis par).
        2. Har question-answer pair ko un skills ke against evaluate karo aur har skill ko 0 se 10 ke beech score do (1 decimal tak).
        3. In skill scores ko combine karke ek Overall Score nikaalo (0 se 100 ke beech).
        4. 3 se 5 concise "Areas to Improve" bullet points do.
        5. Ek chhota 1-line encouraging summary bhi do.
        
        ### Output Format (strictly is JSON structure me do, koi extra text mat likho):
        {
        "role": "string",
        "summary": "string",
        "overall_score": number,
        "skills": [
            { "name": "string", "score": number },
            { "name": "string", "score": number },
            { "name": "string", "score": number },
            { "name": "string", "score": number }
        ],
        "areas_to_improve": ["string", "string", "string"]
        }
        
        Sirf valid JSON return karo, bina kisi extra explanation ke. Give output in english strictly`;
        const input = [{ type: "text", text: prompt }];


        const interactions = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input,
        });

        let data = interactions.output_text;

        data = data
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        data = JSON.parse(data)

        console.log(data);

        const skillBreakdown = data.skills.map((item) => {
            return {
                skillName: item.name,
                score: item.score
            }
        });

        const areasToImprove = data.areas_to_improve;

        const overallResult = {
            overallScore: data.overall_score,
            skillBreakdown,
            areasToImprove,
            summary: data.summary
        }

        await Interview.findByIdAndUpdate(interviewId, {
            $set: { overallResult, isCompleted: true }
        });


        return res.status(200).json(data);

    } catch (e) {
        console.log(e.message)
        return res.status(500).json({ message: "Something went wrong" });
    }

}


export { interview, analyseQuestion, overallFeedback }