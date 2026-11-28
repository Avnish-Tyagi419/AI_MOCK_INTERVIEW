import AuthUI from "../Components/AuthUI";
import LoginForm from "../Components/LoginForm";
import style from "../Styles/Auth.module.css";
export default function Login() {
    return (
        <div className={style.Auth_main}>
            <AuthUI />

            <LoginForm />
        </div>
    );
}