import image from "../assets/Image_2.png";
import style from "../Styles/AuthUI.module.css";

export default function AuthUI() {
    return (
        <div className={style.authUI}>
            <img src={image} alt="" />
        </div>
    );
}