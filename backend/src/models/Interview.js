import mongoose, { mongo } from "mongoose";

const interviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    role: { type: String, required: true },
    difficulty: { type: String, required: true },

    questions: [
        {
            questionNumber: Number,
            text: String,
            answerIsVideo: { type: Boolean, default: false },
            answer: { type: String, default: null },
            video: {
                videoText: { type: String, default: null },
                url: { type: String, default: null },
            },
            feedback: {
                score: Number,
                strengths: [String],
                weaknesses: [String],
                betterAnswer: String
            }
        }
    ],

    overallResult: {
        summary: { type: String },
        overallScore: { type: Number },
        skillBreakdown: [
            {
                skillName: { type: String },
                score: { type: Number }
            }
        ],
        areasToImprove: [String]
    },

    interviewDoneOn: { type: Date, default: Date.now },
    isCompleted: { type: Boolean, default: false }
})

export default mongoose.model("Interview", interviewSchema);