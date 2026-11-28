import httpStatus from "http-status";
import { GoogleGenAI } from "@google/genai";
import Resume from "../models/Resume.js";
import User from "../models/User.js";


const str = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const strList = (arr, max = 30) =>
    Array.isArray(arr) ? arr.map((s) => str(s, 200)).filter(Boolean).slice(0, max) : [];

const objList = (arr, shape, max = 10) =>
    Array.isArray(arr)
        ? arr.slice(0, max).map((item) => {
            const clean = {};
            for (const [key, limit] of Object.entries(shape)) {
                clean[key] = str(item?.[key], limit);
            }
            return clean;
        })
        : [];

const sanitize = (body = {}) => ({
    targetRole: str(body.targetRole, 100),
    personal: {
        fullName: str(body.personal?.fullName, 100),
        email: str(body.personal?.email, 100),
        phone: str(body.personal?.phone, 20),
        location: str(body.personal?.location, 100),
        linkedin: str(body.personal?.linkedin, 200),
        github: str(body.personal?.github, 200),
        portfolio: str(body.personal?.portfolio, 200),
    },
    summary: str(body.summary, 1000),
    education: objList(body.education, {
        institution: 150, degree: 100, field: 100, startYear: 10, endYear: 10, score: 20,
    }),
    experience: objList(body.experience, {
        company: 100, role: 100, startDate: 20, endDate: 20, description: 1500,
    }),
    projects: objList(body.projects, {
        title: 100, techStack: 200, link: 200, description: 1500,
    }),
    skills: strList(body.skills, 40),
    certifications: strList(body.certifications),
    achievements: strList(body.achievements),
});


const getResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({ userId: req.user.id }).lean();

        if (resume) {
            return res.status(httpStatus.OK).json({ saved: true, resume });
        }

        const user = await User.findById(req.user.id).lean();

        return res.status(httpStatus.OK).json({
            saved: false,
            resume: {
                targetRole: user?.role || "",
                personal: { fullName: user?.name || "", email: user?.email || "" },
            },
        });
    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
};


const saveResume = async (req, res) => {
    try {
        const data = sanitize(req.body);

        if (!data.personal.fullName || !data.personal.email) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Name and Email are required" });
        }

        const resume = await Resume.findOneAndUpdate(
            { userId: req.user.id },
            { $set: data },
            { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
        ).lean();

        return res.status(httpStatus.OK).json({ message: "Resume saved successfully", resume });
    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

/* ---------- POST /api/users/createResume/improve ---------- */

const PROMPTS = {
    summary: (role) => `Write a professional resume summary of 2-3 sentences (max 55 words) for a ${role || "software"} candidate.`,
    experience: (role) => `Rewrite this work experience as 3-5 resume bullet points for a ${role || "software"} role.`,
    projects: (role) => `Rewrite this project description as 2-4 resume bullet points for a ${role || "software"} role.`,
};

const improveText = async (req, res) => {
    try {
        const section = str(req.body?.section, 20);
        const text = str(req.body?.text, 1500);
        const role = str(req.body?.role, 100);

        if (!PROMPTS[section]) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Invalid section" });
        }

        if (!text) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Text is required" });
        }

        const prompt = `${PROMPTS[section](role)}

Rules:
- Use only the facts given below. Do NOT invent companies, numbers, tools or achievements.
- Start each bullet with a strong action verb. Keep each bullet under 22 words.
- Keep it ATS friendly: plain text only, no markdown, no asterisks, no quotes.
- ${section === "summary" ? "Return a single paragraph." : "Return one bullet per line, no bullet symbols, no numbering."}
- Return ONLY the final text, nothing else.

Text:
${text}`;

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const interaction = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input: [{ type: "text", text: prompt }],
        });

        const improved = interaction.output_text
            .replace(/```/g, "")
            .split("\n")
            .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, "").trim())
            .filter(Boolean)
            .join(section === "summary" ? " " : "\n");

        return res.status(httpStatus.OK).json({ text: improved });
    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "AI could not improve the text, try again" });
    }
};

export { getResume, saveResume, improveText };