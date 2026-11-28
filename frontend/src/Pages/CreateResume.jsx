import { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import Sidebar from "../Components/Sidebar";
import Toast from "../Components/Toast";
import Loading from "../Components/Loading";
import ResumePreview from "../Components/ResumePreview";
import style from "../Styles/CreateResume.module.css";
import ResumeForm from "../Components/ResumeForms";

const API = import.meta.env.VITE_API_URL + "/api/users/createResume";

const authHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

const emptyResume = {
    targetRole: "",
    personal: { fullName: "", email: "", phone: "", location: "", linkedin: "", github: "", portfolio: "" },
    summary: "",
    education: [],
    experience: [],
    projects: [],
    skills: "",          // comma separated
    certifications: "",  // ek line = ek item
    achievements: "",    // ek line = ek item
};

// backend (arrays) -> form (strings)
const toForm = (data = {}) => ({
    ...emptyResume,
    ...data,
    personal: { ...emptyResume.personal, ...(data.personal || {}) },
    education: data.education || [],
    experience: data.experience || [],
    projects: data.projects || [],
    skills: (data.skills || []).join(", "),
    certifications: (data.certifications || []).join("\n"),
    achievements: (data.achievements || []).join("\n"),
});

// form (strings) -> backend (arrays)
const toPayload = (r) => ({
    ...r,
    skills: r.skills.split(",").map((s) => s.trim()).filter(Boolean),
    certifications: r.certifications.split("\n").map((s) => s.trim()).filter(Boolean),
    achievements: r.achievements.split("\n").map((s) => s.trim()).filter(Boolean),
});

export default function CreateResume() {

    const [alert, setAlert] = useState(null);
    const [resume, setResume] = useState(emptyResume);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [improving, setImproving] = useState(""); // kaunsa field AI se improve ho raha hai

    useEffect(() => {
        const getResume = async () => {
            try {
                const response = await axios.get(API, authHeader());
                setResume(toForm(response.data.resume));
            } catch (e) {
                setAlert({ type: "error", message: e.response?.data?.message || "Could not load resume" });
            } finally {
                setLoading(false);
            }
        };

        getResume();
    }, []);

    const handleSave = async () => {
        try {
            setSaving(true);
            await axios.post(`${API}/save`, toPayload(resume), authHeader());
            setAlert({ type: "success", message: "Resume saved successfully" });
        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message || "Could not save resume" });
        } finally {
            setSaving(false);
        }
    };

    // section: "summary" | "experience" | "projects"
    // index: array wale section ke liye item ka index, summary ke liye undefined
    const handleImprove = async ({ section, index, field, text }) => {
        if (!text?.trim()) {
            return setAlert({ type: "warning", message: "Pehle thoda text likho, phir AI improve karega" });
        }

        const key = `${section}-${index ?? ""}-${field}`;

        try {
            setImproving(key);

            const response = await axios.post(`${API}/improve`, {
                section,
                text,
                role: resume.targetRole,
            }, authHeader());

            setResume((prev) => {
                if (index === undefined) {
                    return { ...prev, [field]: response.data.text };
                }
                const list = [...prev[section]];
                list[index] = { ...list[index], [field]: response.data.text };
                return { ...prev, [section]: list };
            });
        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message || "AI improve failed" });
        } finally {
            setImproving("");
        }
    };

    // browser ka print dialog -> "Save as PDF" select karna hai
    const handleDownload = () => {
        const oldTitle = document.title;
        document.title = `${resume.personal.fullName || "My"} Resume`;
        window.print();
        document.title = oldTitle;
    };

    return (
        <>
            <Toast alert={alert} onClose={() => setAlert(null)} left={"300px"} />
            <div style={{ width: "100vw", height: "100vh", display: "flex" }}>
                <Sidebar />

                {loading ? <Loading page={"Resume Builder"} /> :
                    <div className={style.CreateResume_Container}>
                        <div className={style.leftPane}>
                            <div className={style.header}>
                                <div>
                                    <h1>Create Resume</h1>
                                    <p>Fill the details, AI will polish the text. Preview updates live.</p>
                                </div>
                                <div className={style.actions}>
                                    <Button variant="outlined" onClick={handleSave} disabled={saving}
                                        style={{ borderRadius: "0.5rem", color: "#5B52D4", borderColor: "#5B52D4" }}>
                                        {saving ? "Saving..." : "Save"}
                                    </Button>
                                    <Button variant="contained" onClick={handleDownload}
                                        style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>
                                        Download PDF
                                    </Button>
                                </div>
                            </div>

                            <ResumeForm resume={resume} setResume={setResume}
                                onImprove={handleImprove} improving={improving} />
                        </div>

                        <div className={style.rightPane}>
                            <ResumePreview resume={resume} />
                        </div>
                    </div>
                }
            </div>
        </>
    );
}