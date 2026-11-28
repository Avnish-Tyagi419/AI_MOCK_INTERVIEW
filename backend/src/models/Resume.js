import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },

    targetRole: { type: String, default: "" },

    personal: {
        fullName: { type: String, default: "" },
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        location: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        github: { type: String, default: "" },
        portfolio: { type: String, default: "" },
    },

    summary: { type: String, default: "" },

    education: [
        {
            institution: String,
            degree: String,
            field: String,
            startYear: String,
            endYear: String,
            score: String,
        },
    ],

    experience: [
        {
            company: String,
            role: String,
            startDate: String,
            endDate: String,
            description: String,
        },
    ],

    projects: [
        {
            title: String,
            techStack: String,
            link: String,
            description: String,
        },
    ],

    skills: [String],
    certifications: [String],
    achievements: [String],
}, { timestamps: true });

export default mongoose.model("Resume", resumeSchema);