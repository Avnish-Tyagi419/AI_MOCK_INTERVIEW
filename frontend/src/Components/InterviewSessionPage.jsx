import { useState } from "react";
import Feedback from "./Feedback";
import Session from "./Session";

export default function InterviewSessionPage({ data }) {
    const [isFeedback, setIsFeedback] = useState(false);
    const [aiFeedback, setAiFeedback] = useState("");
    const [idx, setIdx] = useState(0);
    return (
        <>
            {
                isFeedback ? <Feedback idx={idx} setIdx={setIdx} setIsFeedback={setIsFeedback} aiFeedback={aiFeedback} id={data.interviewId} length={data.questions.length} /> :
                    <Session id={data.interviewId} questions={data.questions} idx={idx} setIsFeedback={setIsFeedback} setAiFeedback={setAiFeedback} actualLength={data.actualLength} />
            }
        </>
    );
}