import { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import UserProfile from "../Components/UserProfile";
import Loading from "../Components/Loading";
import axios from "axios";

export default function Profile() {

    const [loading, setLoading] = useState(true);
    const [data, setData] = useState();


    useEffect(() => {
        const getProfile = async () => {

            try {

                const res = await axios.get(import.meta.env.VITE_API_URL + "/api/users/getProfile", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                console.log(res.data);

                setData(res.data);
                setLoading(false);

            } catch (e) {
                console.log("Something Went Wrong");
            }
        }

        getProfile();
    }, []);

    return (
        <div style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
            // overflow: "hidden"
        }}>

            <Sidebar />

            {
                loading ? <Loading page={"profile"} /> :

                    <UserProfile data={data} />
            }


        </div>
    );
}