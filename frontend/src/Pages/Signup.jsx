import AuthUI from "../Components/AuthUI";
import SignupForm from "../Components/SignupForm";
import style from "../Styles/Auth.module.css";

export default function Signup() {
    return (
        <div className={style.Auth_main}>
            <AuthUI />

            <SignupForm />
        </div>
    );
}