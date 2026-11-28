import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import style from "../Styles/UserProfile.module.css";
import { useState } from 'react';
import Toast from './Toast';
import axios from 'axios';

export default function UserProfile({ data }) {

    const [name, setName] = useState(data.name);
    const [role, setRole] = useState(data.role);
    const [experience, setExperience] = useState(data.experience);
    const [alert, setAlert] = useState();

    const handleChanges = async () => {
        setAlert({ type: "info", message: "Wait a minute" });

        try {

            const res = await axios.patch(import.meta.env.VITE_API_URL + "/api/users/getProfile", {
                name,
                role,
                experience,
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            if (res.status === 200) {
                setAlert({
                    type: "success",
                    message: res.data.message,
                })
            }

        } catch (e) {
            setAlert({
                type: "error",
                message: e.response?.data?.message
            })
        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => setAlert(null)} left={"300px"} />
            <div className={style.profile}>
                <div className={style.profile_head}>
                    <h1>Profile Settings</h1>
                    <p>Manage your account information</p>
                </div>
                <div className={style.profile_info}>
                    <div className={style.profile_Name}>
                        <div className={style.profile_nameTag}>
                            {data.nameTag}
                        </div>
                    </div>
                    <div className={style.profile_UserInfo}>
                        <div>
                            <TextField className={style.profile_textField} value={name} onChange={(e) => setName(e.target.value)} label="Full Name" variant="outlined" />
                        </div>
                        <div>
                            <TextField className={style.profile_textField} value={data.email} label="Email" variant="outlined" />
                        </div>
                        <div>
                            <TextField className={style.profile_textField} value={experience} onChange={(e) => setExperience(e.target.value)} label="Experience level" variant="outlined" />
                        </div>
                        <div>
                            <TextField className={style.profile_textField} value={role} onChange={(e) => setRole(e.target.value)} label="Role" variant="outlined" />
                        </div>

                        <Button variant="contained" onClick={handleChanges} >Save Changes</Button>

                    </div>
                </div>
            </div>
        </>
    );
}