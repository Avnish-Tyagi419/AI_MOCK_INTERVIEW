import Button from '@mui/material/Button';
import { useRef, useState } from 'react';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import style from "../Styles/ResumeAnalysis.module.css";
import axios from "axios";
import TextField from '@mui/material/TextField';
import Toast from './Toast';

export default function ResumeAnalysis({ report, setReport }) {

    const [alert, setAlert] = useState(null);
    const [role, setRole] = useState("");
    const resumeRef = useRef(null);
    const jdRef = useRef(null);
    const [fileName, setFileName] = useState("");
    const [jdfile, setJdfile] = useState("");
    const [loading, setLoading] = useState(false)

    const handleRemoveJd = () => {
        setJdfile("");
        jdRef.current.value = ""
    }

    const handleRemoveResume = () => {
        setFileName("");
        resumeRef.current.value = "";
    }

    const handleAnalyse = async () => {
        try {

            const formData = new FormData();
            const file = resumeRef.current.files[0];
            formData.append("Resume", file);

            if (role) {
                formData.append("role", role);
            } else {
                const fileJD = jdRef.current.files[0];
                formData.append("JD", fileJD);
            }

            const token = window.localStorage.getItem("token");

            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/resume/upload", formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }

                });

            setAlert({ type: "success", message: "Resume Analysed Successfully" });

            setTimeout(() => {
                setReport(response?.data);
            }, 3000);
        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message });
        }

    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null);
            }} left={"300px"} />
            <div className={style.ResumeAnalysis_Container}>
                <div className={style.ResumeAnalysis_Info}>
                    <h1>Upload Your Resume</h1>
                    <p>Upload your resume and let AI analyze it for you</p>
                </div>
                <div className={style.ResumeAnalysis_upload}>
                    <div className={style.ResumeAnalysis_resume}>
                        <h3 style={{ marginBottom: "2rem" }}>Upload Resume</h3>
                        <input ref={resumeRef} type="file" style={{ display: "none" }} onChange={(e) => setFileName(e.target.files[0]?.name || "")} />
                        <div className={style.choosefile}>
                            <Button variant='contained' onClick={(e) => resumeRef.current.click()} style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>Choose File</Button>
                        </div>
                        {
                            fileName &&
                            <div className={style.filename}>
                                <span> {fileName}</span>
                                <span style={{ cursor: "pointer", color: "rgb(243, 75, 27)" }} onClick={handleRemoveResume}>Remove file</span>
                            </div>
                        }
                    </div>
                    <div className={style.ResumeAnalysis_jd}>
                        <h3 style={{ marginBottom: "2rem" }}>Upload Job Description(JD)</h3>
                        <TextField value={role} onChange={(e) => {
                            setRole(e.target.value);
                            handleRemoveJd();
                        }} className={style.jd_textfield} label="Enter Role" variant='outlined' />
                        <div className={style.divider}>&nbsp;or&nbsp;</div>
                        <input type="file" ref={jdRef} style={{ display: "none" }} onChange={(e) => setJdfile(e.target.files[0]?.name || "")} />
                        <div className={style.choosefile}>
                            <Button variant='contained' onClick={(e) => {
                                setRole("");
                                jdRef.current.click();
                            }}
                                style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }} >Choose FIle</Button>
                        </div>
                        {
                            jdfile &&
                            <div className={style.filename}>
                                <span> {jdfile}</span>
                                <span onClick={handleRemoveJd} style={{ cursor: "pointer", color: "rgb(243, 75, 27)" }}>Remove File</span>
                            </div>
                        }

                    </div>

                </div>
                <div className={style.ResumeAnalysis_Analyse}>
                    <Button onClick={() => {
                        handleAnalyse(),
                            setAlert({ type: "info", message: "Analysing your Resume" })
                    }} variant='contained'>Analyse</Button>
                </div>
            </div>
        </>
    );
}