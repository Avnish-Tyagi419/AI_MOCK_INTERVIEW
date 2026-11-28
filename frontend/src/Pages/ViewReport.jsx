import { useParams } from "react-router-dom";
import Report from "../Components/Report";
import Sidebar from "../Components/Sidebar";
import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "../Components/Loading";

export default function ViewReport() {

    const { interviewId } = useParams();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState();

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get(import.meta.env.VITE_API_URL + `/api/users/viewReport/${interviewId}`);
                setData(res.data);
                setLoading(false);

            } catch (e) {
                console.log(e);
            }
        }

        getData();
    }, [])

    return (
        <div style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
        }}>
            <Sidebar />

            {
                loading ? <Loading page={"Report"} /> :

                    <Report data={data} />
            }


        </div>
    );
}