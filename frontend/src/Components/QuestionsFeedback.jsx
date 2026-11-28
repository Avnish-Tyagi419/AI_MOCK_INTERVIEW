import { useState } from "react";
import Button from '@mui/material/Button';
import Questions from "./Questions";
import AnswerAnalysis from "./AnswerAnalysis";
import style from "../Styles/QuestionsFeedback.module.css";

export default function QuestionFeedback({ questions }) {

    const [idx, setIdx] = useState(0);
    const [isQuestion, setIsQuestion] = useState(true);

    console.log(questions[idx].feedback);


    return (
        <div className={style.QuestionFeedback_container}>
            {
                isQuestion ?
                    <Questions questions={questions[idx]} idx={idx} /> :
                    <AnswerAnalysis feedback={questions[idx].feedback} />
            }
            <div className={style.QuestionFeedback_button} >
                <Button className={style.btn} variant="contained" disabled={idx === 0 ? true : false} onClick={() => {
                    setIdx((prev) => prev - 1);
                }}>Previous</Button>
                <Button className={style.btn} variant="contained" onClick={() => {
                    setIsQuestion((prev) => !prev);
                }}> {isQuestion ? "Answer Analysis" : "Que./Ans."}</Button>
                <Button className={style.btn} variant="contained" disabled={idx + 1 >= questions.length ? true : false} onClick={() => {
                    setIdx((prev) => prev + 1);
                }}>Next</Button>
            </div>
        </div >
    );
}