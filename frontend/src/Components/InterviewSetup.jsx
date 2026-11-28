import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';
import style from "../Styles/InterviewSetup.module.css";
import { useState } from 'react';
import axios from 'axios';
import InterviewSessionPage from './InterviewSessionPage';
import Toast from "./Toast";
import Session from './Session';



export default function InterviewSetup() {
    const [difficulty, setDifficulty] = useState('Easy');
    const [jobRole, setJobRole] = useState("React Developer");
    const [experience, setExperience] = useState("1 year");
    const [questions, setQuestion] = useState("10 Questions");
    const [data, setData] = useState([]);
    const [questionsComes, setQuestionComes] = useState(false);
    const [alert, setAlert] = useState(null);

    const handleInterview = async () => {
        try {

            console.log("Button Clicked");

            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/interview", {
                jobRole,
                experirnceLevel: experience,
                difficultyLevel: difficulty,
                totalQuestions: questions
            }, {
                headers: {
                    Authorization: `Bearer ${window.localStorage.getItem("token")}`
                }
            });

            setData({
                questions: response.data.questions,
                interviewId: response.data.interviewId
            })


            if (data) {
                setAlert({ type: "success", message: "Stay focused your Interview is starting" })

                setTimeout(() => {
                    setQuestionComes(true);
                }, 3000)
            }

        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message });
        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"300px"} />
            {
                questionsComes ? <InterviewSessionPage data={data} /> :
                    <div className={style.setup_container}>
                        <div className={style.setup_card}>
                            <h2>Interview Setup</h2>
                            <p className={style.subtitle}>
                                Customise your interview experience
                            </p>

                            <div className={style.form_group}>
                                <label>Job Role</label>
                                <select value={jobRole} onChange={(e) => setJobRole(e.target.value)}>
                                    <option>React Developer</option>
                                    <option>Frontend Developer</option>
                                    <option>Backend Developer</option>
                                    <option>Full Stack Developer</option>
                                </select>
                            </div>

                            {/* <div className={style.form_group}>
                    <label>Experience Level</label>
                    <select value={experience} onChange={(e) => setExperience(e.target.value)}>
                        <option>1 Year</option>
                        <option>2 Years</option>
                        <option>3 Years</option>
                        </select>
                        </div> */}

                            <div className={style.form_group}>
                                <label>Difficulty Level</label>

                                <div className={style.difficulty_buttons}>
                                    <button onClick={() => {
                                        setDifficulty("Easy")
                                    }} className={difficulty === "Easy" ? style.active : ""}>Easy</button>
                                    <button onClick={() => {
                                        setDifficulty("Medium")
                                    }} className={difficulty === "Medium" ? style.active : ""}>Medium</button>
                                    <button onClick={() => {
                                        setDifficulty("Hard")
                                    }} className={difficulty === "Hard" ? style.active : ""}>Hard</button>
                                </div>
                            </div>

                            <div className={style.form_group}>
                                <label>Number of Questions</label>
                                <select value={questions} onChange={(e) => setQuestion(e.target.value)}>
                                    <option>10 Questions</option>
                                    <option>15 Questions</option>
                                    <option>20 Questions</option>
                                </select>
                            </div>
                            <Button variant='contained' onClick={() => {
                                handleInterview();
                                setAlert({ type: "info", message: "Preparing for Interview" })
                            }} className={style.start_btn}>
                                Start Interview
                            </Button>
                        </div>
                    </div>
            }
        </>
        // <Session questions={[
        //     "What is the main difference between state and props in React?",
        //     "What is the purpose of the useState hook and how do you use it to manage component state?"]
        // } />
    );
}