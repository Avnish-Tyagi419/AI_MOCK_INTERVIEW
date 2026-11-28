import { useEffect, useState } from "react";
import Content from "../Components/Dashboard/Content";
import Sidebar from "../Components/Sidebar";
import Toast from "../Components/Toast";
import axios from "axios";
import Loading from "../Components/Loading";

export default function Dashboard() {

    const [alert, setAlert] = useState(null);
    const [data, setData] = useState(null);
    const [interviewData, setInterviewData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {


        const getDashData = async () => {
            try {

                const response = await axios.get(import.meta.env.VITE_API_URL + "/api/users/getContent/getDashboardData", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });
                if (response.status === 200) {
                    console.log(response.data);
                    setData(response.data.data);
                    setInterviewData(response.data.interviewData);
                    setLoading(false);
                }

            } catch (e) {
                console.log(e.message);
                setAlert({ type: "error", message: e.response?.data?.message });
            }

        }

        getDashData();
    }, [])

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"300px"} />
            <div style={{
                width: "100vw",
                height: "100vh",
                display: "flex",
                // overflow: "hidden"
            }}>
                <Sidebar />
                {
                    loading === true ?
                        <Loading page={"Dashboard"} />

                        : <Content data={data} interviewData={interviewData} />
                }
            </div>
        </>
    );
}