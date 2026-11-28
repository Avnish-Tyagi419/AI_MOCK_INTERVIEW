import { Link } from "react-router-dom"
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import PermIdentityOutlinedIcon from '@mui/icons-material/PermIdentityOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import styles from "../Styles/sidebar.module.css";
import { NavLink } from "react-router-dom";

export default function Sidebar() {

    return (
        <div className={styles.sidebar} >
            <div className={styles.logocontainer}>
                <p> <span className={styles.logo}>AI</span>AI MOCK INTERVIEW</p>
            </div>

            <div className={styles.item}>
                <li>
                    <NavLink to="/dashboard" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}><DashboardOutlinedIcon /> Dashboard</NavLink>
                </li>

                <li>
                    <NavLink to="/Interview" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <AccessTimeOutlinedIcon /> Start Interview</NavLink>
                </li>
                <li>
                    <NavLink to="/resume" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <FeedOutlinedIcon /> Resume Analysis</NavLink>
                </li>

                <li>
                    <NavLink to="/createResume" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <NoteAddOutlinedIcon /> Create Resume</NavLink>
                </li>

                <li>
                    <NavLink to="/history" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <HistoryOutlinedIcon />Interview History</NavLink>
                </li>

                <li>
                    <NavLink to="/profile" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <PermIdentityOutlinedIcon /> Profile</NavLink>
                </li>


                <li>
                    <NavLink to="/logout" className={({ isActive }) =>
                        isActive ? styles.active : ""
                    } style={{ textDecoration: "none" }}> <LogoutOutlinedIcon /> Logout</NavLink>
                </li>
            </div>
        </div>
    );
}