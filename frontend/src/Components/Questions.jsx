import style from "../Styles/Questions.module.css";

export default function Questions({ questions, idx }) {
    return (
        <>
            <div >
                <p className={style.Questions_que} >
                    Que_{idx + 1}.&nbsp;{questions.text}
                </p>
            </div>
            {
                questions.answerIsVideo ?
                    <div className={style.Questions_VideoAns}>
                        <p className={style.Questions_para} >Your Answer</p>
                        <video src={questions.video.url} autoPlay muted controls></video>
                    </div> :
                    <div className={style.Questions_TextAns}>
                        {
                            questions.answer !== "null" ?
                                <>

                                    <p className={style.Questions_para}>Your Answer</p>
                                    <p style={{ color: "blue", fontSize: "1.1rem" }}>{questions.answer}</p>
                                </>
                                :
                                <p className={style.Questions_para}>No answer was Provided by you.</p>
                        }

                    </div>
            }
        </>
    );
}