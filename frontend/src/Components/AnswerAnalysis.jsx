import style from "../Styles/AnswerAnalysis.module.css";

export default function AnswerAnalysis({ feedback }) {
    return (
        <>
            {
                feedback.weaknesses.length > 0 ?
                    <div className={style.AnswerAnalysis_weakness}>
                        <p className={style.AnswerAnalysis_para} >Weakness</p>
                        {
                            feedback.weaknesses.map((item, idx) => {
                                return (
                                    <div className={style.AnswerAnalysis_item} key={idx}>
                                        <span className={style.red_dot}>✕</span>
                                        <span>{item}</span>
                                    </div>
                                )
                            })
                        }
                    </div> : <></>
            }

            {
                feedback.strengths.length > 0 ?
                    <div className={style.AnswerAnalysis_strength}>
                        <p className={style.AnswerAnalysis_para}>Strengths</p>
                        {
                            feedback.strengths.map((item, idx) => {
                                return (
                                    <div className={style.AnswerAnalysis_item} key={idx}>
                                        <span className={style.green_dot}>✓</span>
                                        <span>{item}</span>
                                    </div>
                                );
                            })
                        }
                    </div> : <></>
            }

            <div className={style.AnswerAnalysis_BetterAnswer}>
                <p className={style.AnswerAnalysis_para}>Better Ansewer</p>
                <p>{feedback.betterAnswer}</p>
            </div>

            <div className={style.score}>
                <p className={style.AnswerAnalysis_para}>Score</p>
                <p className={style.AnswerAnalysis_score} >{feedback.score}/10</p>
            </div>

        </>
    );
}