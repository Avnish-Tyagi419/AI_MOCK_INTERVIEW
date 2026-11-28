import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import style from "../Styles/LoginForm.module.css";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import axios from "axios";
import { GoogleLogin } from '@react-oauth/google';
import OTPSender from './OTPSender';
import Toast from './Toast';

export default function SignupForm() {

    const [isSent, setIsSent] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [alert, setAlert] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState();
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (verified) => {
        try {
            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/signup", {
                name,
                email,
                password,
                isVerified: verified ?? isVerified,
            });

            console.log(response.data);

            if (response.data.isVerified === false) {
                return setIsSent(true);
            }

            console.log("signup status ", response.status)

            if (response.status === 200 || response.status === 201) {
                setAlert({ type: "success", message: response.data.message });

                setTimeout(() => {
                    localStorage.setItem("token", response.data.token);
                    navigate("/dashboard");
                }, 2000);
            }
        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message });
        }
    }

    const handleGoogleSuccess = async (googleToken) => {
        try {

            const res = await axios.post(import.meta.env.VITE_API_URL + "/api/users/googleAuth", {
                token: googleToken.credential,
            });

            if (res.status === 200 || res.status === 201) {
                setAlert({ type: "success", message: res.data.message });
                setTimeout(() => {
                    localStorage.setItem("token", res.data.token);
                    navigate("/dashboard");
                }, 2000);
            }


        } catch (e) {
            setAlert({ type: "error", message: e.res?.data?.message });

        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"30%"} />
            <div className={style.loginForm_container}>
                <div>
                    <h1>Welcome !!</h1>
                    <p className={style.light}>Create new account</p>
                </div>
                {
                    isSent ? <OTPSender email={email} setIsVerified={setIsVerified} handleRegister={handleRegister} /> :
                        <>
                            <div className={style.loginForm_fields}>
                                <TextField label="Full Name" variant="outlined" value={name} onChange={(e) => setName(e.target.value)} />
                                <TextField label="Email" variant="outlined" value={email} onChange={(e) => setEmail(e.target.value)} />
                                <TextField value={password} onChange={(e) => setPassword(e.target.value)} label="Password" variant="outlined"
                                    type={showPassword ? 'text' : 'password'}
                                    slotProps={{
                                        input: {
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                                <Button onClick={() => {
                                    handleRegister();
                                    setError("");
                                }} variant='contained' style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>Verify Email</Button>
                                {error &&
                                    <p style={{ color: "red", fontSize: "1rem" }}>{error}</p>
                                }
                            </div>
                            <div className={style.loginForm_loginOption}>
                                <div className={`${style.light} ${style.divider}`}>or continue with</div>
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={(e) => console.log(e.message)}
                                />
                                <p className={style.light}>Login to an existing account ?  <span onClick={() => navigate("/login")}>&nbsp;&nbsp; Login</span> </p>
                            </div>
                        </>
                }

            </div>
        </>
    );
}