import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import style from "../Styles/CreateResume.module.css";

const EMPTY = {
    education: { institution: "", degree: "", field: "", startYear: "", endYear: "", score: "" },
    experience: { company: "", role: "", startDate: "", endDate: "", description: "" },
    projects: { title: "", techStack: "", link: "", description: "" },
};

const purple = { backgroundColor: "#5B52D4", borderRadius: "0.5rem" };

/* IMPORTANT: ye chhote components function ke BAHAR define kiye hain.
   Agar inhe ResumeForm ke andar likhoge to har keystroke par remount honge
   aur TextField ka focus chala jaayega. */

function Field({ label, value, onChange, ...rest }) {
    return (
        <TextField size="small" variant="outlined" label={label} value={value || ""}
            onChange={(e) => onChange(e.target.value)} fullWidth {...rest} />
    );
}

function AiButton({ busy, onClick }) {
    return (
        <Button size="small" onClick={onClick} disabled={busy}
            startIcon={<AutoAwesomeOutlinedIcon />}
            style={{ color: "#5B52D4", textTransform: "none" }}>
            {busy ? "Improving..." : "Improve with AI"}
        </Button>
    );
}

function Block({ title, addLabel, onAdd, children }) {
    return (
        <div className={style.block}>
            <div className={style.blockHeader}>
                <h3>{title}</h3>
                {onAdd && <Button size="small" variant="contained" style={purple} onClick={onAdd}>{addLabel}</Button>}
            </div>
            {children}
        </div>
    );
}

function ItemCard({ onRemove, children }) {
    return (
        <div className={style.itemCard}>
            <div className={style.removeRow}>
                <Button size="small" color="error" startIcon={<DeleteOutlinedIcon />}
                    onClick={onRemove} style={{ textTransform: "none" }}>
                    Remove
                </Button>
            </div>
            {children}
        </div>
    );
}

export default function ResumeForm({ resume, setResume, onImprove, improving }) {

    /* ---------- state updaters ---------- */

    const setTop = (field, value) =>
        setResume((prev) => ({ ...prev, [field]: value }));

    const setPersonal = (field, value) =>
        setResume((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));

    const setItem = (section, index, field, value) =>
        setResume((prev) => {
            const list = [...prev[section]];
            list[index] = { ...list[index], [field]: value };
            return { ...prev, [section]: list };
        });

    const addItem = (section) =>
        setResume((prev) => ({ ...prev, [section]: [...prev[section], { ...EMPTY[section] }] }));

    const removeItem = (section, index) =>
        setResume((prev) => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));

    const isBusy = (section, index, field) => improving === `${section}-${index ?? ""}-${field}`;

    const p = resume.personal;

    return (
        <div className={style.form}>

            <Block title="Target role">
                <Field label="Role you are applying for (e.g. Node.js Developer)"
                    value={resume.targetRole} onChange={(v) => setTop("targetRole", v)} />
            </Block>

            <Block title="Personal details">
                <div className={style.grid2}>
                    <Field label="Full name *" value={p.fullName} onChange={(v) => setPersonal("fullName", v)} />
                    <Field label="Email *" value={p.email} onChange={(v) => setPersonal("email", v)} />
                    <Field label="Phone" value={p.phone} onChange={(v) => setPersonal("phone", v)} />
                    <Field label="Location" value={p.location} onChange={(v) => setPersonal("location", v)} />
                    <Field label="LinkedIn URL" value={p.linkedin} onChange={(v) => setPersonal("linkedin", v)} />
                    <Field label="GitHub URL" value={p.github} onChange={(v) => setPersonal("github", v)} />
                    <Field label="Portfolio URL" value={p.portfolio} onChange={(v) => setPersonal("portfolio", v)} />
                </div>
            </Block>

            <Block title="Summary">
                <Field label="Write 1-2 lines about yourself, AI will make it professional" multiline minRows={3}
                    value={resume.summary} onChange={(v) => setTop("summary", v)} />
                <div className={style.aiRow}>
                    <AiButton busy={isBusy("summary", undefined, "summary")}
                        onClick={() => onImprove({ section: "summary", field: "summary", text: resume.summary })} />
                </div>
            </Block>

            <Block title="Education" addLabel="Add education" onAdd={() => addItem("education")}>
                {resume.education.map((edu, i) => (
                    <ItemCard key={i} onRemove={() => removeItem("education", i)}>
                        <div className={style.grid2}>
                            <Field label="College / School" value={edu.institution} onChange={(v) => setItem("education", i, "institution", v)} />
                            <Field label="Degree (B.Tech)" value={edu.degree} onChange={(v) => setItem("education", i, "degree", v)} />
                            <Field label="Field (Computer Science)" value={edu.field} onChange={(v) => setItem("education", i, "field", v)} />
                            <Field label="CGPA / Percentage" value={edu.score} onChange={(v) => setItem("education", i, "score", v)} />
                            <Field label="Start year" value={edu.startYear} onChange={(v) => setItem("education", i, "startYear", v)} />
                            <Field label="End year" value={edu.endYear} onChange={(v) => setItem("education", i, "endYear", v)} />
                        </div>
                    </ItemCard>
                ))}
            </Block>

            <Block title="Experience / Internship" addLabel="Add experience" onAdd={() => addItem("experience")}>
                {resume.experience.map((exp, i) => (
                    <ItemCard key={i} onRemove={() => removeItem("experience", i)}>
                        <div className={style.grid2}>
                            <Field label="Company" value={exp.company} onChange={(v) => setItem("experience", i, "company", v)} />
                            <Field label="Role" value={exp.role} onChange={(v) => setItem("experience", i, "role", v)} />
                            <Field label="Start (Jun 2025)" value={exp.startDate} onChange={(v) => setItem("experience", i, "startDate", v)} />
                            <Field label="End (Aug 2025 / Present)" value={exp.endDate} onChange={(v) => setItem("experience", i, "endDate", v)} />
                        </div>
                        <Field label="What did you do? (one point per line)" multiline minRows={3}
                            value={exp.description} onChange={(v) => setItem("experience", i, "description", v)} />
                        <div className={style.aiRow}>
                            <AiButton busy={isBusy("experience", i, "description")}
                                onClick={() => onImprove({ section: "experience", index: i, field: "description", text: exp.description })} />
                        </div>
                    </ItemCard>
                ))}
            </Block>

            <Block title="Projects" addLabel="Add project" onAdd={() => addItem("projects")}>
                {resume.projects.map((proj, i) => (
                    <ItemCard key={i} onRemove={() => removeItem("projects", i)}>
                        <div className={style.grid2}>
                            <Field label="Project title" value={proj.title} onChange={(v) => setItem("projects", i, "title", v)} />
                            <Field label="Tech stack (React, Node.js, MongoDB)" value={proj.techStack} onChange={(v) => setItem("projects", i, "techStack", v)} />
                            <Field label="Live / GitHub link" value={proj.link} onChange={(v) => setItem("projects", i, "link", v)} />
                        </div>
                        <Field label="What does it do? (one point per line)" multiline minRows={3}
                            value={proj.description} onChange={(v) => setItem("projects", i, "description", v)} />
                        <div className={style.aiRow}>
                            <AiButton busy={isBusy("projects", i, "description")}
                                onClick={() => onImprove({ section: "projects", index: i, field: "description", text: proj.description })} />
                        </div>
                    </ItemCard>
                ))}
            </Block>

            <Block title="Skills">
                <Field label="Comma separated (JavaScript, React, Node.js, MongoDB)" multiline minRows={2}
                    value={resume.skills} onChange={(v) => setTop("skills", v)} />
            </Block>

            <Block title="Certifications">
                <Field label="One per line" multiline minRows={2}
                    value={resume.certifications} onChange={(v) => setTop("certifications", v)} />
            </Block>

            <Block title="Achievements">
                <Field label="One per line" multiline minRows={2}
                    value={resume.achievements} onChange={(v) => setTop("achievements", v)} />
            </Block>
        </div>
    );
}