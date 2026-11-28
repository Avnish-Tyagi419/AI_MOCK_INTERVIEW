import ReportFeedback from "./ReportFeedback";
import styles from "../Styles/Report.module.css";
import { useState } from "react";
import QuestionFeedback from "./QuestionsFeedback";

export default function Report({ data }) {
    const [show, setShow] = useState(true);
    return (
        <div className={styles.Report_Container} >
            <div className={styles.Report_Heading} >
                <h2>Detailed Interview Report</h2>
            </div>
            <div className={styles.Report_Content} >
                <div className={styles.Report_head}>
                    <div style={{ cursor: "pointer" }} className={show ? styles.click : styles.elseClick} onClick={() => {
                        setShow(true);
                    }}>Feedback</div>

                    <div style={{ cursor: "pointer" }} className={show ? styles.elseClick : styles.click} onClick={() => {
                        setShow(false);
                    }} >Questions</div>
                </div>
                {
                    show ?
                        <ReportFeedback role={data.role} summary={data.overallResult.summary} score={data.overallResult.overallScore} improve={data.overallResult.areasToImprove} /> :
                        <QuestionFeedback questions={data.questions} />
                }
            </div>
        </div>
    );

}