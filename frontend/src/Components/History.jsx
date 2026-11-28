import styles from "../Styles/History.module.css";
import Button from '@mui/material/Button';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InterviewSessionPage from "./InterviewSessionPage";
import axios from "axios";
import Toast from "./Toast";

export default function History({ data, incomplete }) {

    const navigate = useNavigate();

    const [alert, setAlert] = useState(null);

    const handleAction = async (interviewId) => {
        if (incomplete && incomplete === true) {
            navigate(`/retake/${interviewId}`);
        } else {
            navigate(`/viewReport/${interviewId}`);
        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null);
            }} left={"300px"} />
            <div className={styles.recent}>
                <div className={styles.head}>
                    {
                        incomplete && incomplete === true ? "Incomplete Interviews" : "Recent Interviews"
                    }
                </div>
                <div className={styles.fieldInfo}>
                    <div className={styles.field}>
                        JOB Role
                    </div>
                    <div className={styles.rowInfo}>
                        {
                            !(incomplete && incomplete === true) ?
                                <div>
                                    <p style={{ color: "green", padding: "0.2rem 0.5rem", backgroundColor: "rgba(0, 255 , 0 , 0.2)", borderRadius: "0.8rem" }}>Score</p>
                                </div> : <></>
                        }

                        <div>
                            <p style={{ color: "black", padding: "0.2rem 0.5rem", backgroundColor: "rgba(0, 0 , 0 , 0.2)", borderRadius: "0.8rem" }}>Date</p>
                        </div>
                        <div>

                            <Button style={{ borderRadius: "0.8rem" }} >Action</Button>
                        </div>
                    </div>
                </div>
                {
                    data && data.length > 0 ?
                        data.map((item) => {
                            return <>
                                <div key={item.interviewId} className={styles.fieldInfo}>
                                    <div className={styles.field}>
                                        {item.role}
                                    </div>
                                    <div className={styles.rowInfo}>
                                        {
                                            !(incomplete && incomplete === true) ?
                                                <div>
                                                    <p style={{ color: "green", padding: "0.2rem 0.5rem", backgroundColor: "rgba(0, 255 , 0 , 0.2)", borderRadius: "0.8rem" }}>{item.score}</p>
                                                </div> : <></>
                                        }
                                        <div>
                                            <p style={{ color: "black", padding: "0.2rem 0.5rem", backgroundColor: "rgba(0, 0 , 0 , 0.2)", borderRadius: "0.8rem" }}>{item.date}</p>
                                        </div>
                                        <div>
                                            <Button onClick={() => {
                                                setAlert({ type: "info", message: "wait for few seconds" })
                                                handleAction(item.interviewId);
                                            }} style={{ borderRadius: "0.8rem" }} > {incomplete && incomplete === true ? "Re-Take" : "View Report"}</Button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        }) : <div style={{
                            height: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                            gap: "1rem"

                        }}>
                            {
                                incomplete ? <>

                                    <p style={{ color: "green", fontSize: "1.2rem" }}>Great !! your all interview all completed</p>
                                </> :
                                    <>
                                        <h2>No Interview Yet</h2>
                                        <p>Start Interview to know how questions are asked and what's your skill level</p>
                                        <Button onClick={() => {
                                            navigate("/interview");
                                        }} variant="outlined" style={{
                                            backgroundColor: "rgb(111, 2, 220)",
                                            color: "white"
                                        }}>Start Interview</Button>
                                    </>
                            }
                        </div>
                }

            </div>
        </>
    );
}