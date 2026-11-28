import Button from '@mui/material/Button';
import style from "../Styles/Feedback.module.css";
import axios from 'axios';
import Toast from './Toast';
import { useState } from 'react';
import OverallFeedback from './OverallFeedback';

export default function Feedback({ idx, setIdx, setIsFeedback, aiFeedback, id, length }) {

    const [alert, setAlert] = useState(null);
    const [isFinished, setIsFinshed] = useState(false);
    const [data, setData] = useState("");

    const handleSubmit = async () => {

        if (idx + 1 !== length) {
            setIdx((idx) => idx + 1);
            setIsFeedback(false);
        } else {
            try {
                const response = await axios.post(import.meta.env.VITE_API_URL + `/api/users/interview/overallFeedback/${id}`, {}, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });
                setData(response.data);
                setIsFinshed(true);
            } catch (e) {
                setAlert({ type: "error", message: e.response?.data?.message });
            }
        }

    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"300px"} />
            {
                isFinished ? <OverallFeedback data={data} /> :
                    <div className={style.feedback_container}>
                        <div className={style.feedback_heading}>
                            <h1>AI FEEDBACK</h1>
                        </div>
                        <div className={style.feedback_content}>
                            <div className={style.feedback_score}>
                                <p>Score</p>
                                <p style={{ color: "green" }}>{aiFeedback.score}/10</p>
                            </div>
                            {
                                aiFeedback.strengths.length > 0 ?

                                    <div className={style.feedback_strength}>
                                        <p>Strengths</p>

                                        {aiFeedback.strengths.map((item, idx) => (
                                            <div className={style.list_item} key={idx}>
                                                <span className={style.green_dot}>✓</span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div> : <></>
                            }
                            {
                                aiFeedback.weaknesses.length > 0 ?
                                    <div className={style.feedback_weakness}>
                                        <p>Weaknesses</p>

                                        {aiFeedback.weaknesses.map((item, idx) => (
                                            <div className={style.list_item} key={idx}>
                                                <span className={style.red_dot}>✕</span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div> : <></>
                            }
                            <div className={style.feedback_answer}>
                                <p>Better Answer</p>
                                <div>{aiFeedback.betterAnswer}</div>
                            </div>
                        </div>
                        <div className={style.feedback_button}>
                            <Button onClick={() => {
                                handleSubmit();
                                setAlert({ type: "info", message: "Response for your overall interview will be generated in few minutes" })
                            }} variant='contained'>{idx + 1 === length ? "Finish Interview" : "Next Question"}</Button>
                        </div>
                    </div >
            }
        </>
    );
}