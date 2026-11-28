import style from "../Styles/LoginForm.module.css";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { useState } from 'react';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';
import ForgotPassword from "./ForgotPassword";
import Toast from "./Toast";

export default function LoginForm() {

    const navigate = useNavigate();

    // alert ab ek object hai: { type: "success" | "error", message: "..." }
    const [alert, setAlert] = useState(null);
    const [forgot, setForgot] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/login", {
                email,
                password
            });

            if (response.status == 200) {
                setAlert({ type: "success", message: response.data.message || "Login successful!" });
                localStorage.setItem("token", response.data.token);

                setTimeout(() => {
                    navigate("/dashboard");
                }, 2000);
            }

        } catch (e) {
            console.log(e);
            const msg = e.response?.data?.message || e.message;
            setAlert({ type: "error", message: msg });
        }
    }

    const handleGoogleSuccess = async (googleToken) => {
        try {
            const res = await axios.post(import.meta.env.VITE_API_URL + "/api/users/googleAuth", {
                token: googleToken.credential,
            });

            setAlert({ type: "success", message: res.data.message || "Login successful!" });
            localStorage.setItem("token", res.data.token);

            setTimeout(() => {
                navigate("/dashboard");
            }, 2000);

        } catch (e) {
            console.log(e);
            const msg = e.response?.data?.message || e.message;
            setAlert({ type: "error", message: msg });
        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => setAlert(null)} left={"30%"} />
            <div className={style.loginForm_container}>


                <div>
                    <h1>Welcome Back !!</h1>
                    <p className={style.light}>Login to your account</p>
                </div>
                {
                    forgot ? <ForgotPassword /> : <>
                        <div className={style.loginForm_fields}>
                            <TextField value={email} onChange={(e) => setEmail(e.target.value)} label="Email" variant="outlined" />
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
                            <p style={{ cursor: "pointer" }} onClick={() => setForgot(true)} className={style.light}>Forgot Password</p>
                            <Button variant='contained' onClick={handleLogin} style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>Login</Button>
                        </div>
                        <div className={style.loginForm_loginOption}>
                            <p className={`${style.light} ${style.divider}`}>or continue with</p>
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={(e) => setAlert({ type: "error", message: "Google login failed" })}
                                className={style.googleButton} />
                            <p className={style.light}>Don't have an account ?  <span onClick={() => navigate("/signup")} >&nbsp;&nbsp; Register</span> </p>
                        </div>
                    </>
                }

            </div>
        </>
    );
}