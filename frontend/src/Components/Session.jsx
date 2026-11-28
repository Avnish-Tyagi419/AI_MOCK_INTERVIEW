import Button from '@mui/material/Button';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import Toast from './Toast';
import style from "../Styles/Session.module.css";
import demoVideoImage from "../assets/Image_3.png";

export default function Session({ id, questions, idx, setIsFeedback, setAiFeedback, actualLength }) {

    const [alert, setAlert] = useState(null);
    const [answer, setAnswer] = useState(null);
    const [isText, setIsText] = useState(null);
    const [isResponseComing, setIsResponseComing] = useState(false);

    console.log(questions);
    console.log(idx);
    console.log(isResponseComing);

    const totalTime = 300;
    const timerRef = useRef(null);
    const [remainingTime, setRemainingTime] = useState(null);
    const videoTime = 120;
    const videoTimeRef = useRef(null);
    const [videoRemainingTime, setVideoRemainingTime] = useState(null);
    const [recordingSarted, setRecordingStarted] = useState(false);

    const streamRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    let chunks = useRef([]);
    const [videoUrl, setVideoUrl] = useState(null);
    const videoRef = useRef(null);
    const [isPause, setIsPause] = useState(false);
    const blobRef = useRef(null);


    useEffect(() => {
        if (videoRemainingTime === null) {
            return;
        }

        if (videoRemainingTime === 0) {
            setAlert({ type: "info", message: "Video Recording ended (2 min. Completed)" });
            handleStop();
            return;
        }

        if (!isPause) {
            videoTimeRef.current = setTimeout(() => {
                setVideoRemainingTime((prev) => prev - 1);
            }, 1000)
        }

        return () => {
            clearTimeout(videoTimeRef.current);
        }
    }, [videoRemainingTime, isPause]);


    useEffect(() => {
        if (remainingTime === null) {
            return;
        }

        if (remainingTime === 0) {

            setAlert({ type: "info", message: "Time's up" });

            setTimeout(() => {
                setAlert(null);
                handleSubmit();
            }, 1000);

            return;
        }

        timerRef.current = setTimeout(() => {
            setRemainingTime((prev) => prev - 1);
        }, 1000);

        return () => {
            clearTimeout(timerRef.current);
        }

    }, [remainingTime]);

    const handleRecording = async () => {

        try {

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });

            streamRef.current = stream;

            videoRef.current.srcObject = stream;
            chunks = [];
            blobRef.current = null;

            console.log(stream.getAudioTracks());

            const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
                ? 'video/webm;codecs=vp9,opus'
                : 'video/webm;codecs=vp8,opus';

            const mediaRecorder = new MediaRecorder(stream, { mimeType });

            mediaRecorderRef.current = mediaRecorder;

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunks.push(e.data);
                }
            }

            mediaRecorder.onstop = () => {

                const blob = new Blob(
                    chunks,
                    {
                        type: mediaRecorder.mimeType || "video/webm"
                    }
                )

                console.log("blob = ", blob);

                blobRef.current = blob;

                const Url = URL.createObjectURL(blob);

                setVideoUrl(Url);

                if (streamRef.current) {
                    streamRef.current.getTracks().forEach((track) => track.stop());
                }

                if (videoRef.current) {
                    videoRef.current.srcObject = null;
                }

                setIsPause(false);
                setRecordingStarted(false);
            }

            mediaRecorder.start();
            setIsPause(false);

        } catch (e) {
            console.log(e.message);
            setAlert({ type: "error", message: "Audio and Video Permission required" });
        }

    }

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60);
        const s = sec % 60;

        return `${String(m).padStart("2", "0")}:${String(s).padStart("2", "0")}`;
    }

    const handleResumePause = () => {
        const recorder = mediaRecorderRef.current;

        if (!recorder) {
            return
        }

        if (recorder.state === "paused") {
            recorder.resume();
            setIsPause(false);
            return;
        }

        if (recorder.state === "recording") {

            recorder.pause();
            setIsPause(true);

        }
    }

    const handleStop = () => {
        const recorder = mediaRecorderRef.current;

        if (!recorder) {
            return;
        }

        if (recorder.state === "paused" || recorder.state === "recording") {
            setVideoRemainingTime(null);
            recorder.stop();
        }

        setRecordingStarted(false);
        setIsPause(false);

    }

    const handleExit = () => {
        window.location.href = "/interview";
    }

    const handleSubmit = async () => {

        handleStop();
        setRemainingTime(null);
        setVideoRemainingTime(null);

        try {
            const formData = new FormData();

            formData.append("question", questions[idx]);
            formData.append("questionNumber", idx + 1);
            console.log("blobref", blobRef.current);
            if (blobRef === null || blobRef.current === null) {
                formData.append("answerText", answer);
                formData.append("answerIsVideo", false);
            } else {
                formData.append("answerIsVideo", true);
                formData.append("answerVideo", blobRef.current, "answer.webm");
            }

            const response = await axios.post(import.meta.env.VITE_API_URL + `/api/users/interview/analyseQuestion/${id}?q=${actualLength - questions.length + 1 || idx + 1}`, formData, {
                headers: {
                    Authorization: `Bearer ${window.localStorage.getItem("token")}`
                }
            });

            if (response.status === 200) {
                console.log(response.data.url)
                console.log(response.data.public_id);
                setIsResponseComing(false);
                setIsFeedback(true);
                setAiFeedback(response.data);
            }

        } catch (e) {
            setIsResponseComing(false);
            setRemainingTime(totalTime)
            setAlert({ type: "error", message: e.response?.data.message });
        }
    }

    const handleSetAnswer = () => {
        chunks = [];
        setVideoUrl(null);
        setAnswer(null);
        blobRef.current = null;
    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"300px"} />

            <div className={style.session_container}>
                <div className={style.session_info}>
                    <p>Questions {idx + 1} out of {questions.length} </p>
                    <Button onClick={handleExit} variant='outlined' disabled={isResponseComing}>Exit Interview</Button>
                </div>

                <div className={style.session_question}>

                    <span style={{ fontSize: "1.1rem" }}>{questions[idx]} </span>
                    <span style={{ color: "green", fontWeight: "bold", fontSize: "1.2rem" }} >Time Left :  {remainingTime ? formatTime(remainingTime) : "05:00"} </span>

                </div>

                {
                    isText ?
                        <div className={style.session_answer_textfield}>

                            <textarea
                                className={style.session_textarea} placeholder="Write your answer" value={answer}
                                onChange={(e) => {
                                    if (remainingTime === null) {
                                        setRemainingTime(totalTime);
                                    }
                                    setAnswer(e.target.value);

                                }}
                            />

                        </div> :

                        <div className={style.session_answer_file}>

                            <div className={style.file}>
                                {
                                    videoUrl ? <video src={videoUrl} controls={true}></video> :
                                        recordingSarted ?
                                            <video ref={videoRef} muted autoPlay>Max 2 min. Recording</video> : <div>
                                                <img src={demoVideoImage} alt="Demo Video" />
                                            </div>
                                }
                            </div>

                            <div className={style.buttons}>
                                {
                                    !recordingSarted ?
                                        <Button onClick={() => {
                                            setRecordingStarted(true);
                                            setVideoRemainingTime(videoTime);
                                            setVideoUrl(null);
                                            handleRecording();
                                            if (remainingTime === null) {
                                                setRemainingTime(totalTime);
                                            }
                                        }} variant='outlined' disabled={isResponseComing}>Start Recording</Button>
                                        : <>
                                            <Button onClick={() => {
                                                handleResumePause();
                                            }} variant='outlined' disabled={isResponseComing}> {isPause ? "Resume Recording" : "Pause Recording"} </Button>
                                            <span style={{ color: "green", fontWeight: "bold", fontSize: "1.2rem" }} >Time Left :  {videoRemainingTime ? formatTime(videoRemainingTime) : "05:00"} </span>
                                            <Button onClick={() => {
                                                handleStop();
                                            }} variant='outlined' disabled={isResponseComing}>Stop Recording</Button>
                                        </>
                                }
                            </div>

                        </div>
                }

                <div className={style.session_action}>
                    <Button onClick={() => {
                        setIsText((prev) => !prev)
                        handleSetAnswer();
                    }} variant='contained' disabled={isResponseComing}>{!isText ? "Click here to write" : "Switch to video recording"}</Button>
                    <Button onClick={() => {
                        setAlert({ type: "info", message: "Analysing your answer" });
                        handleSubmit();
                        setIsResponseComing(true);
                    }} variant='contained' disabled={isResponseComing || recordingSarted}>Submit Answer</Button>
                </div>

            </div>
        </>
    );
}














// {
//     const [answer, setAnswer] = useState("");
//     const [alert, setAlert] = useState(null);
//     const remainingRef = useRef(null);
//     const [remaining, setRemaining] = useState(null);
//     const duration = 300;
//     const intervalRef = useRef(null);
//     const [recordingStarted, setRecordingStarted] = useState(false);
//     const [isPaused, setIsPaused] = useState(false);
//     const [recordedVideoUrl, setRecordedVideoUrl] = useState(null);
//     const videoRef = useRef(null);
//     const mediaRecorderRef = useRef(null);
//     const streamRef = useRef(null);
//     const chunksRef = useRef([]);

//     console.log(remaining);

//     const handleRecording = async () => {

//         try {

//             // Camera and microphone access
//             const stream =
//                 await navigator.mediaDevices.getUserMedia({
//                     audio: true,
//                     video: true
//                 });


//             // Stream ko ref me save kar rahe hain
//             streamRef.current = stream;

//             // Purane chunks remove karna
//             chunksRef.current = [];


//             // MediaRecorder create karna
//             const mediaRecorder = new MediaRecorder(stream);


//             // MediaRecorder ko ref me save karna
//             mediaRecorderRef.current = mediaRecorder;


//             // Jab recording ka data available ho
//             mediaRecorder.ondataavailable = (event) => {

//                 if (event.data.size > 0) {
//                     chunksRef.current.push(event.data);
//                 }

//             };


//             // Jab recording stop ho
//             mediaRecorder.onstop = () => {

//                 // Saare chunks ko ek Blob me convert karna
//                 const blob = new Blob(
//                     chunksRef.current,
//                     {
//                         type: "video/webm"
//                     }
//                 );


//                 // Blob ka temporary URL banana
//                 const videoUrl = URL.createObjectURL(blob);


//                 // Recorded video URL state me save
//                 setRecordedVideoUrl(videoUrl);


//                 // Camera aur microphone band karna
//                 if (streamRef.current) {

//                     streamRef.current
//                         .getTracks()
//                         .forEach((track) => track.stop());

//                 }


//                 // Live stream remove karna
//                 if (videoRef.current) {
//                     videoRef.current.srcObject = null;
//                 }

//             };


//             // Recording start
//             mediaRecorder.start();

//             setRecordingStarted(true);

//             setIsPaused(false);

//         } catch (error) {

//             console.error(error);

//             setAlert({
//                 type: "error",
//                 message: "Camera and microphone permission is required."
//             });

//         }
//     };

//     useEffect(() => {
//         if (recordingStarted && videoRef.current && streamRef.current) {
//             videoRef.current.srcObject = streamRef.current;
//         }
//     }, [recordingStarted]);


//     // =====================================================
//     // PAUSE / RESUME RECORDING
//     // =====================================================

//     const handlePauseResume = () => {

//         const recorder = mediaRecorderRef.current;


//         // Agar recorder available nahi hai
//         if (!recorder) {
//             return;
//         }


//         // Agar recording currently chal rahi hai
//         if (recorder.state === "recording") {

//             recorder.pause();
//             setIsPaused(true);

//         }

//         // Agar recording paused hai
//         else if (recorder.state === "paused") {

//             recorder.resume();
//             setIsPaused(false);

//         }

//     };


//     // =====================================================
//     // STOP RECORDING
//     // =====================================================

//     const handleStopRecording = () => {

//         const recorder = mediaRecorderRef.current;


//         if (!recorder) {
//             return;
//         }


//         if (
//             recorder.state === "recording" ||
//             recorder.state === "paused"
//         ) {

//             recorder.stop();

//             setRecordingStarted(false);

//             setIsPaused(false);

//         }

//     };


//     // =====================================================
//     // TIMER
//     // =====================================================

//     useEffect(() => {

//         // Agar timer start nahi hua
//         if (remaining === null) {
//             return;
//         }


//         // Agar time khatam ho gaya
//         if (remaining === 0) {

//             setAlert({
//                 type: "info",
//                 message: "Time's up"
//             });


//             // Recording chal rahi hai to stop karo
//             if (
//                 mediaRecorderRef.current &&
//                 (
//                     mediaRecorderRef.current.state === "recording" ||
//                     mediaRecorderRef.current.state === "paused"
//                 )
//             ) {

//                 handleStopRecording();

//             }


//             setTimeout(() => {

//                 setAlert(null);

//                 handleSubmit();

//             }, 1000);


//             return;
//         }


//         // 1 second ke baad timer ko 1 kam karo
//         intervalRef.current = setTimeout(() => {

//             setRemaining((prev) => prev - 1);

//         }, 1000);


//         // Previous timeout cleanup
//         return () => {
//             clearTimeout(intervalRef.current);
//         };

//     }, [remaining]);


//     // =====================================================
//     // FORMAT TIMER
//     // =====================================================

//     const formatTime = (sec) => {

//         const m = Math.floor(sec / 60);

//         const s = sec % 60;

//         return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
//     };


//     // =====================================================
//     // SUBMIT ANSWER
//     // =====================================================

//     const handleSubmit = async () => {

//         try {

//             // Agar recording chal rahi hai
//             if (
//                 mediaRecorderRef.current &&
//                 (
//                     mediaRecorderRef.current.state === "recording" ||
//                     mediaRecorderRef.current.state === "paused"
//                 )
//             ) {

//                 handleStopRecording();

//             }


//             const response = await axios.post(
//                 import.meta.env.VITE_API_URL+"/api/users/interview/analyseQuestion",
//                 {
//                     answer,
//                     question: questions[idx]
//                 }
//             );


//             setAlert({
//                 type: "success",
//                 message: "AI based Feedback for your answer"
//             });


//             console.log(response.data);


//             setTimeout(() => {

//                 setAiFeedback(response.data);

//                 setIsFeedback(true);

//             }, 3000);


//         } catch (e) {

//             setAlert({
//                 type: "error",
//                 message:
//                     e.response?.data?.message ||
//                     "Something went wrong"
//             });

//         }

//     };


//     // =====================================================
//     // CLEANUP
//     // =====================================================

//     useEffect(() => {

//         return () => {

//             // Timer cleanup
//             if (intervalRef.current) {
//                 clearTimeout(intervalRef.current);
//             }


//             // Camera + microphone cleanup
//             if (streamRef.current) {

//                 streamRef.current
//                     .getTracks()
//                     .forEach((track) => track.stop());

//             }


//             // Recorded video URL cleanup
//             if (recordedVideoUrl) {
//                 URL.revokeObjectURL(recordedVideoUrl);
//             }

//         };

//     }, [recordedVideoUrl]);
//     return (
//         <>
//             <Toast
//                 alert={alert}
//                 onClose={() => {
//                     setAlert(null);
//                 }}
//                 left={"300px"}
//             />


//             <div className={style.session_container}>
//                 <div className={style.session_info}>

//                     <p>
//                         Question {idx + 1} out of {questions.length}
//                     </p>

//                     <Button variant="outlined">
//                         Exit Interview
//                     </Button>

//                 </div>

//                 <div className={style.session_question}>

//                     <span>
//                         {questions[idx]}
//                     </span>

//                     <span
//                         style={{
//                             color: "green",
//                             fontSize: "1.2rem",
//                             fontWeight: "bold"
//                         }}
//                     >
//                         Time left:{" "}
//                         {
//                             remaining === null
//                                 ? "05:00"
//                                 : formatTime(remaining)
//                         }

//                     </span>

//                 </div>

//                 <div className={style.session_answer_file}>

//                     <div className={style.file}>

//                         {
//                             recordedVideoUrl ?
//                                 <video
//                                     style={{
//                                         height: "100%",
//                                         width: "100%",
//                                         padding: "0"
//                                     }}
//                                     src={recordedVideoUrl}
//                                     autoPlay
//                                     playsInline
//                                     muted
//                                     controls={!!recordedVideoUrl}
//                                 /> :
//                                 recordingStarted ?
//                                     <video
//                                         style={{
//                                             height: "100%",
//                                             width: "100%",
//                                             padding: "0"

//                                         }}
//                                         ref={videoRef}
//                                         autoPlay
//                                         playsInline
//                                         muted
//                                         controls={!!recordedVideoUrl}
//                                     /> : <h4>Max 2 minute Recording</h4>
//                         }


//                     </div>


//                     <div className={style.buttons}>

//                         {
//                             !recordingStarted ? (

//                                 <Button
//                                     onClick={() => {
//                                         setRecordedVideoUrl(null);
//                                         if (remaining === null) {
//                                             setRemaining(duration);
//                                         } else {
//                                             setRemaining((prev) => prev - 1);
//                                         }
//                                         handleRecording();
//                                     }}
//                                     variant="contained"
//                                 >
//                                     Start Recording
//                                 </Button>

//                             ) : (

//                                 <>

//                                     <Button
//                                         onClick={handlePauseResume}
//                                         variant="contained"
//                                     >
//                                         {
//                                             isPaused
//                                                 ? "Resume Recording"
//                                                 : "Pause Recording"
//                                         }
//                                     </Button>


//                                     <Button
//                                         onClick={handleStopRecording}
//                                         variant="contained"
//                                     >
//                                         Stop Recording
//                                     </Button>

//                                 </>

//                             )
//                         }

//                     </div>

//                 </div>

//                 {/* <div className={style.session_divider}>
//                     or
//                 </div>

//                 <div className={style.session_answer_textfield}>

//                     <textarea
//                         className={style.session_textarea}
//                         placeholder="Write your answer"
//                         value={answer}
//                         onChange={(e) => {

//                             if (remaining === null) {
//                                 setRemaining(duration);
//                             }

//                             setAnswer(e.target.value);

//                         }}
//                     />

//                 </div> */}

//                 <div className={style.session_action}>

//                     <Button
//                         onClick={() => {

//                             setAlert({
//                                 type: "info",
//                                 message: "Analysing your answer"
//                             });

//                             handleSubmit();

//                         }}
//                         variant="contained"
//                     >
//                         Submit Answer
//                     </Button>

//                 </div>

//             </div>
//         </>
//     );
// }