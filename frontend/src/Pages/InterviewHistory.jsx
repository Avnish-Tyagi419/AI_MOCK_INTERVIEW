import { useEffect, useState } from "react";
import History from "../Components/History";
import Sidebar from "../Components/Sidebar";
import axios from "axios"
import Toast from "../Components/Toast";
import Loading from "../Components/Loading";

export default function InterviewHistory() {

    const [data, setData] = useState(null);
    const [alert, setAlert] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getHistory = async () => {
            try {
                const response = await axios.get(import.meta.env.VITE_API_URL + "/api/users/getcontent/getHistory", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                console.log(response.data);

                if (response.status === 200 && response.data.isData) {
                    setData(response.data.data);
                }

                setLoading(false);

            } catch (e) {
                setAlert({ type: "error", message: e.response?.data?.message });
                console.log(e.message);
            }
        }

        getHistory();
    }, [])

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null);
            }} left={"300px"} />
            <div style={{
                width: "100vw",
                height: "100vh",
                display: "flex",
                // overflow: "hidden"
            }}>
                <Sidebar />
                {
                    loading == true ? <Loading page={"History"} /> :

                        <History data={data} />
                }
            </div>
        </>
    );
}