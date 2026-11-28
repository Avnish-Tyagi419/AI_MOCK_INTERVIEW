import { useState } from "react";
import style from "../Styles/LoginForm.module.css";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import axios from "axios";
import Toast from "./Toast";

export default function OTPSender({ email, setEmail, setVerify, handleRegister, setIsVerified }) {

    const [rerender, setRerender] = useState(false);
    const [alert, setAlert] = useState(null);
    const [success, setSuccess] = useState("");
    const [isSent, setIsSent] = useState(false);
    const [OTPValue, setOTPValue] = useState("");


    const handleSendOtp = async () => {
        try {

            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/forgotPassword/send-otp", {
                email,
            });

            setAlert({ type: "success", message: response.data.message })

            setSuccess(response.data.success);
            setIsSent(false);

        } catch (e) {
            setAlert({ type: "error", message: e.response?.data?.message })
        }
    }

    const handleVerifyOtp = async () => {
        try {

            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/forgotPassword/verify-otp", {
                email,
                otp: OTPValue
            });

            setAlert({ type: "success", message: response.data.message });

            setRerender(true);

            setTimeout(() => {
                if (setIsVerified) {
                    console.log(response.data.success);
                    setIsVerified(response.data.success);
                } else {
                    setVerify(response.data.success);
                }
                handleRegister && handleRegister(response.data.success);
            }, 3000);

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
                success ?
                    <div className={style.loginForm_fields}>
                        <TextField label="Email" variant="outlined" value={email} />
                        <TextField label="Enter OTP" variant="outlined" value={OTPValue} onChange={(e) => setOTPValue(e.target.value)} />
                        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                            <Button onClick={() => {

                                setAlert({ type: "info", message: "sending OTP" });
                                setOTPValue("");
                                setIsSent(true);
                                handleSendOtp();

                            }} style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem", color: "white" }} variant='outlined'>Send again</Button>
                            <Button onClick={() => {
                                handleVerifyOtp();

                            }} variant='contained' style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem" }}>Verify OTP</Button>

                        </div>
                    </div> :
                    <div className={style.loginForm_fields}>
                        <TextField label="Email" variant="outlined" value={email} onChange={(e) => setEmail && setEmail(e.target.value)} />
                        <Button style={{ backgroundColor: "#5B52D4", borderRadius: "0.5rem", color: "white" }} onClick={() => {
                            setAlert({ type: "info", message: "sending OTP" })
                            handleSendOtp();
                            setIsSent("true");
                        }} variant='outlined'>Send OTP</Button>
                    </div>
            }
        </>
    )
}