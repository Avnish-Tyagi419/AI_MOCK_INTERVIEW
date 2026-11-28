import style from "../Styles/AnalysisReport.module.css";

export default function AnalysisReport({ report }) {

    console.log(report);

    return (
        <div className={style.report_container}>
            <div className={style.report_info}>
                <h1>Resume Analysis Report</h1>
                <p>Here's what we found in our Resume</p>
            </div>
            <div className={style.showing_report}>
                <div className={style.report_ats}>
                    <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>ATS Score</p>
                    <div style={{
                        background: `conic-gradient(#5348ed ${report.atsScore}%, #cfcbfb 0)`,
                    }} className={style.atsScore}>{report.atsScore}%</div>
                    <p style={{ fontSize: "1.2rem", color: report.color }}>{report.scoreLabel}</p>
                    <p>{report.scoreDescription}</p>
                </div>
                <div className={style.report_skills}>
                    <div className={style.report_skills_strength}>
                        <p style={{ fontSize: "1.5rem" }}>Strengths</p>
                        <div className={style.strength_container}>
                            {

                                report.strengths.length > 0 ? report.strengths.map((item, idx) => {
                                    return (
                                        <div>
                                            {item}
                                        </div>
                                    )
                                }) : <></>
                            }
                        </div>
                    </div>
                    <div className={style.report_skills_weakness}>
                        <p style={{ fontSize: "1.5rem" }}>Weakness</p>
                        <div className={style.weakness_container}>
                            {
                                report.missingSkills.length > 0 ? report.missingSkills.map((item, idx) => {
                                    return (
                                        <div key={idx}>
                                            {item}
                                        </div>
                                    )
                                }) : <></>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className={style.report_suggestion}>
                <p style={{ fontSize: "1.5rem" }}>Suggested Improvements</p>
                <ul>
                    {
                        report.suggestions.length > 0 ? report.suggestions.map((item, idx) => {
                            return (
                                <li key={idx}>
                                    {item}
                                </li>
                            )
                        }) : <></>
                    }
                </ul>
            </div>

        </div>
    );
}