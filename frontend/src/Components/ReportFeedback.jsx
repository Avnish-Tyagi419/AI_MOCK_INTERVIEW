import style from "../Styles/ReportFeedback.module.css";

export default function ReportFeedback({ role, summary, score, improve }) {
    return (
        <div className={style.ReportFeedback_Container}>
            <div className={style.ReportFeedback_Overview}>
                <div className={style.ReportFeedback_Description}>

                    <div className={style.ReportFeedback_Role} >
                        {role} Interview

                    </div>
                    <div className={style.ReportFeedback_Summary}>
                        <span style={{ color: "black", fontSize: "1.2rem" }}>Summary</span> {summary}
                    </div>
                </div>
                <div className={style.scoreSection}>
                    <div
                        className={style.scoreCircle}
                        style={{
                            background: `conic-gradient(#5348ed ${score}%, #e4e1fb 0)`,
                        }}
                    >
                        <div className={style.scoreInner}>
                            <span className={style.scoreValue}>{score}/100</span>
                        </div>
                    </div>
                    <p className={style.scoreLabel}>Overall Score</p>
                </div>
            </div>

            <div className={style.ReportFeedback_Improve}>
                <span style={{ fontSize: "1.2rem", fontWeight: 'bold' }}>
                    Areas To Improve
                </span>
                {
                    improve.length > 0 ? improve.map((item, idx) => {
                        return (
                            <div key={idx}>
                                {item}
                            </div>
                        )
                    }) : <></>
                }
            </div>
        </div>
    );
}