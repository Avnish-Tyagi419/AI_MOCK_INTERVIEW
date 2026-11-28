import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import style from "../Styles/LoginForm.module.css";
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import OTPSender from './OTPSender';
import Toast from './Toast';

export default function ForgotPassword() {

    const [alert, setAlert] = useState(null);
    const [isSent, setIsSent] = useState(false);
    const [verify, setVerify] = useState(false);
    const [success, setSuccess] = useState(false);
    const [isOtp, setIsOtp] = useState(true);
    const [OTPValue, setOTPValue] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const navigateTo = useNavigate();

    const handleChangePassword = async () => {
        try {

            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/forgotPassword/change-password", {
                email,
                password
            });

            console.log("Password status", response.status);

            if (response.status === 200) {
                setAlert({ type: "success", message: response.data.message })

                setTimeout(() => {
                    window.location.href = "/login";
                }, 2000);

            }

        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message })
        }
    }

    return (
        <>
            <Toast alert={alert} onClose={() => {
                setAlert(null)
            }} left={"30%"} />
            {
                verify ?
                    <div className={style.loginForm_fields}>
                        <TextField label="Email" variant="outlined" value={email} />
                        <div style={{ color: "green", fontWeight: "bold" }}>OTP verified</div>
                        <TextField label="Password" variant="outlined" value={password} onChange={(e) => setPassword(e.target.value)}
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
                        <Button variant='contained' onClick={() => {
                            handleChangePassword();
                            setError("");
                        }} style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>Change Password</Button>
                    </div> :
                    <OTPSender email={email} setVerify={setVerify} setEmail={setEmail} />
            }

        </>
    );
}