import style from "../Styles/Loading.module.css";

export default function Loading({ page }) {
    return (
        <div className={style.box}>
            Loading {page}....
        </div>
    );
}