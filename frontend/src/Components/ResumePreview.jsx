import style from "../Styles/CreateResume.module.css";

// "- point" ya "• point" jaisa kuch bhi likha ho, clean bullets bana deta hai
const toLines = (text = "") =>
    text.split("\n").map((l) => l.replace(/^\s*[-•*]\s*/, "").trim()).filter(Boolean);

const toList = (text = "", sep) =>
    text.split(sep).map((s) => s.trim()).filter(Boolean);

const range = (a, b) => [a, b].filter(Boolean).join(" - ");

function Section({ title, children }) {
    return (
        <section className={style.rSection}>
            <h2>{title}</h2>
            {children}
        </section>
    );
}

function Bullets({ text }) {
    const lines = toLines(text);
    if (!lines.length) return null;
    return (
        <ul>
            {lines.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
    );
}

export default function ResumePreview({ resume }) {

    const { personal: p, summary, education, experience, projects } = resume;

    const skills = toList(resume.skills, ",");
    const certifications = toList(resume.certifications, "\n");
    const achievements = toList(resume.achievements, "\n");

    const contact = [p.phone, p.email, p.location].filter(Boolean);
    const links = [p.linkedin, p.github, p.portfolio].filter(Boolean);

    // jis education/experience/project me kuch bhi nahi bhara use skip karo
    const hasData = (obj) => Object.values(obj).some((v) => String(v || "").trim());
    const edu = education.filter(hasData);
    const exp = experience.filter(hasData);
    const proj = projects.filter(hasData);

    return (
        <div className={`${style.printArea} ${style.paper}`}>

            <header className={style.rHeader}>
                <h1>{p.fullName || "Your Name"}</h1>
                {resume.targetRole && <div className={style.rRole}>{resume.targetRole}</div>}
                {contact.length > 0 && <div className={style.rContact}>{contact.join("  |  ")}</div>}
                {links.length > 0 && <div className={style.rContact}>{links.join("  |  ")}</div>}
            </header>

            {summary.trim() && (
                <Section title="Summary">
                    <p>{summary}</p>
                </Section>
            )}

            {skills.length > 0 && (
                <Section title="Skills">
                    <p>{skills.join(", ")}</p>
                </Section>
            )}

            {exp.length > 0 && (
                <Section title="Experience">
                    {exp.map((e, i) => (
                        <div key={i} className={style.rItem}>
                            <div className={style.rRow}>
                                <strong>{[e.role, e.company].filter(Boolean).join(", ")}</strong>
                                <span>{range(e.startDate, e.endDate)}</span>
                            </div>
                            <Bullets text={e.description} />
                        </div>
                    ))}
                </Section>
            )}

            {proj.length > 0 && (
                <Section title="Projects">
                    {proj.map((pr, i) => (
                        <div key={i} className={style.rItem}>
                            <div className={style.rRow}>
                                <strong>{pr.title}</strong>
                                <span>{pr.link}</span>
                            </div>
                            {pr.techStack && <div className={style.rTech}>Tech: {pr.techStack}</div>}
                            <Bullets text={pr.description} />
                        </div>
                    ))}
                </Section>
            )}

            {edu.length > 0 && (
                <Section title="Education">
                    {edu.map((ed, i) => (
                        <div key={i} className={style.rItem}>
                            <div className={style.rRow}>
                                <strong>{ed.institution}</strong>
                                <span>{range(ed.startYear, ed.endYear)}</span>
                            </div>
                            <div className={style.rRow}>
                                <span>{[ed.degree, ed.field].filter(Boolean).join(" in ")}</span>
                                {ed.score && <span>{ed.score}</span>}
                            </div>
                        </div>
                    ))}
                </Section>
            )}

            {certifications.length > 0 && (
                <Section title="Certifications">
                    <ul>{certifications.map((c, i) => <li key={i}>{c}</li>)}</ul>
                </Section>
            )}

            {achievements.length > 0 && (
                <Section title="Achievements">
                    <ul>{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
                </Section>
            )}
        </div>
    );
}