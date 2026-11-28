import Interview from "../models/Interview.js";
import User from "../models/User.js";

const getHistory = async (req, res) => {
    try {

        console.log("interview history");
        const userId = req.user.id

        const Interviews = await Interview.find({ userId: userId, isCompleted: true }).sort({ interviewDoneOn: -1 });

        console.log(Interviews);

        if (Interviews.length === 0) {
            console.log("Nothing in interviews");
            return res.status(200).json({ isData: false })
        }

        const data = Interviews.map((item) => {
            return {
                role: item.role,
                date: item.interviewDoneOn.toLocaleDateString("en-IN"),
                interviewId: item._id,
                score: item.overallResult.overallScore,
            };
        });

        console.log(data);

        return res.status(200).json({ data, isData: true });


    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

const getDashboardData = async (req, res) => {
    try {

        const userId = req.user.id;

        const user = await User.find({ userId });

        const Interviews = await Interview.find({ userId }).sort({ interviewDoneOn: -1 }).populate("userId");

        let data = {};

        let bestScore = 0;
        let averageScore = 0;
        let incompleteInterview = 0;

        let interviewData = [];

        Interviews.forEach((item) => {
            if (bestScore < item.overallResult.overallScore) {
                bestScore = item.overallResult.overallScore
            }


            if (item.isCompleted === false) {
                incompleteInterview += 1;
                interviewData.push({
                    role: item.role,
                    date: item.interviewDoneOn.toLocaleDateString("en-IN"),
                    interviewId: item._id,
                    score: item.overallResult.overallScore,

                })
            } else {
                averageScore = averageScore + item.overallResult.overallScore;
            }

        })

        averageScore = Math.ceil(averageScore / (Interviews.length - incompleteInterview)) || 0;

        data = {
            name: user.name,
            totalInterviews: Interviews.length,
            bestScore,
            averageScore,
            incompleteInterview,
        }

        console.log(data);

        return res.status(200).json({ data, interviewData });

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
}


export { getHistory, getDashboardData }