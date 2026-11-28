import Interview from "../models/Interview.js";

const retake = async (req, res) => {
    try {

        const { interviewId } = req.params;

        console.log(interviewId);
        const interview = await Interview.findById(interviewId);

        console.log(interview);
        let idx = null;

        let questions = []
        interview.questions.forEach((item, i) => {
            if (item.answer === null && item.video.videoText === null) {
                if (idx === null) {
                    idx = i;
                }
                questions.push(item.text);
            }
        })

        console.log("QUESTIONS = ", questions);

        return res.status(200).json({ questions, actualLength: interview.questions.length, idx });

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

export default retake;