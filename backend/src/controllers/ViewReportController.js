import Interview from "../models/Interview.js";

const viewReport = async (req, res) => {

    const { interviewId } = req.params;

    try {

        console.log("Report Comes ::");
        const interview = await Interview.findById(interviewId);

        return res.status(200).json(interview);

    } catch (e) {
        console.log(e.message);
        return res.status(500).json({ message: "Something went wrong" });
    }

}

export default viewReport;