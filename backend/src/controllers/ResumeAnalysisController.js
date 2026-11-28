import multer from "multer";
import httpStatus from "http-status"
import { GoogleGenAI } from "@google/genai";


const resumeAnalysis = async (req, res) => {

    try {
        if (!req.files?.Resume?.[0]) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Resume file is required" });
        }

        const resumeFile = req.files.Resume[0];

        if (resumeFile.mimetype !== "application/pdf") {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Only PDF file are allowed for Resume" });
        }

        const hasJD = req.files?.JD?.[0];
        const hasRole = req.body?.role;

        if (!hasJD && !hasRole) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Provide either Role or Job Description" })
        }

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const resumeBlob = new Blob([resumeFile.buffer], { type: "application/pdf" });
        const uploadedResume = await ai.files.upload({
            file: resumeBlob,
            config: { mimeType: "application/pdf" }
        });

        const resume = {
            type: "document",
            uri: uploadedResume.uri,
            mime_type: uploadedResume.mimeType
        }

        const prompt = `You are an ATS (Applicant Tracking System) checker. Analyze the given resume (and Job Description/Role if provided) and return ONLY a valid JSON object — no markdown, no code fences, no extra text before or after.

            Strictly follow this exact JSON structure:

            {
            "atsScore": <number between 0-100>,
            "scoreLabel": "<one of: Excellent Score, Good Score, Average Score, Needs Improvement>",
            "color":"scorelabel ke hissab se hona chaaiye like Excellent then green like in rgb"
            "scoreDescription": "<one short sentence, max 15 words, summarizing the score>",
            "strengths": ["<skill1>", "<skill2>", "..."],
            "missingSkills": ["<skill1>", "<skill2>", "..."],
            "suggestions": ["<suggestion1>", "<suggestion2>", "..."]
            }

            Rules:
            - "strengths" should list skills/keywords found in the resume that match the role/JD.
            - "missingSkills" should list important skills/keywords required by the role/JD but NOT found in the resume.
            - "suggestions" should be 3-5 short, actionable improvement points (max 12 words each).
            - Do not add any keys other than the ones specified above.
            - Do not wrap the JSON in backticks or any other text.`;

        let input = [{
            type: "text", text: prompt
        }];

        if (hasJD) {
            const JDBlob = new Blob([hasJD.buffer], { type: "application/pdf" });
            const uploadedJD = await ai.files.upload({
                file: JDBlob,
                config: { mimeType: "application/pdf" }
            });

            const inputText = { type: "text", text: `You are an ATS checker then check the score for given resume based on the Job Description provided` };
            const inputJD = {
                type: "document",
                uri: uploadedJD.uri,
                mime_type: uploadedJD.mimeType
            }

            input.push(inputText);
            input.push(inputJD);
        } else {
            const inputRole = { type: "text", text: `You are an ATS checker then check the score for given resume based on the field that is ${hasRole}` };
            input.push(inputRole);
        }

        input.push(resume);


        const interaction = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input,
        });
        console.log(interaction.output_text);

        const cleanText = interaction.output_text.replace(/```json|```/g, "").trim();
        const parsedResult = JSON.parse(cleanText);

        return res.status(200).json(parsedResult);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

}

export { resumeAnalysis };