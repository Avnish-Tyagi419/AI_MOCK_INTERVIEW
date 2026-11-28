import { useEffect, useState } from "react";
import InterviewSessionPage from "../Components/InterviewSessionPage";
import Sidebar from "../Components/Sidebar";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Retake() {

    const { interviewId } = useParams();
    const [data, setData] = useState();

    useEffect(() => {

        const getData = async () => {

            try {

                const response = await axios.get(import.meta.env.VITE_API_URL + `/api/users/retake/${interviewId}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")} `
                    }
                });



                setData({
                    questions: response.data.questions,
                    actualLength: response.data.actualLength,
                    interviewId,
                })

            } catch (e) {
                console.log(e.response.data.message);
            }
        }

        getData()

    }, [])

    return (
        <div style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
            // overflow: "hidden"
        }}>
            <Sidebar />

            {data && <InterviewSessionPage data={data} />}

        </div>
    );
}