import Button from '@mui/material/Button';
import styles from '../Styles/OverallFeedback.module.css';

export default function OverallFeedback({ data }) {

    console.log(data);


    const handleRetake = () => {
        window.location.href = "/interview";
    }

    return (
        <div className={styles.overallFeedback_container}>
            <div className={styles.header}>
                <h1>Interview Completed 🎉</h1>
                <p>Great Job here is your Interview performance</p>
            </div>

            <div className={styles.summaryCard}>
                <div className={styles.scoreSection}>
                    <div
                        className={styles.scoreCircle}
                        style={{
                            background: `conic-gradient(#5348ed ${data.overall_score}%, #e4e1fb 0)`,
                        }}
                    >
                        <div className={styles.scoreInner}>
                            <span className={styles.scoreValue}>{data.overall_score}/100</span>
                        </div>
                    </div>
                    <p className={styles.scoreLabel}>Overall Score</p>
                </div>

                <div className={styles.skillsList}>
                    {
                        data.skills.length > 0 ?
                            data.skills.map((item, idx) => {
                                return (
                                    <div key={idx} className={styles.skillRow}>
                                        <span className={styles.skillName}>
                                            {item.name}
                                        </span>
                                        <span className={styles.skillScore}>
                                            {item.score}/10
                                        </span>
                                    </div>
                                )
                            })
                            : <></>
                    }
                </div>
            </div>

            <div className={styles.improveCard}>
                <p >Areas to improve</p>
                <ul className={styles.improveList}>
                    {
                        data.areas_to_improve.length > 0 ?
                            data.areas_to_improve.map((item, idx) => {
                                return (
                                    <div key={idx} className={styles.improveItem}>{item}</div>
                                )
                            })
                            : <></>
                    }
                </ul>
            </div>

            <div className={styles.actions}>
                <Button className={styles.retakeBtn} onClick={handleRetake} variant='outlined'>Retake Interview</Button>
            </div>
        </div>
    );
}