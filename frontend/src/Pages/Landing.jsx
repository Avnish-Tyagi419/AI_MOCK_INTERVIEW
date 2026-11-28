import Button from '@mui/material/Button';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
import style from "../Styles/Landing.module.css";
import aiImage from "../assets/Image_1.png";
import { useNavigate } from 'react-router-dom';

export default function Landing() {

    const navigateTo = useNavigate();

    return (
        <div className={style.landing}>
            <div className={style.landing_header}>
                <div className={style.landing_header_logo}>
                    <p> <span >AI</span> AI MOCK INTERVIEW</p>
                </div>
                <div className={style.landing_header_button}>
                    <Button variant="contained" onClick={() => navigateTo("/login")}>Login</Button>
                    <Button variant="contained" onClick={() => navigateTo("/signup")}>SignUp</Button>
                </div>
            </div>

            <div className={style.landing_content}>
                <div className={style.landing_content_info}>
                    <h1>Ace Your Next Interview With <span>AI</span></h1>
                    <p>Practice real interview questions, get AI-powered feedback, and improve your skills</p>
                    <Button variant='contained' onClick={() => navigateTo("/signup")}>Get Started</Button>
                </div>
                <div className={style.landing_content_image}>
                    <img src={aiImage} alt="AI" />
                </div>
            </div>

            <div className={style.landing_footer}>
                <div> < PsychologyOutlinedIcon className={style.landing_footer_icon} /> AI Generated Question</div>
                <div> <HeadphonesOutlinedIcon className={style.landing_footer_icon} /> Video Interivew</div>
                <div> <ForumOutlinedIcon className={style.landing_footer_icon} /> AI Feedback</div>
                <div> <AnalyticsOutlinedIcon className={style.landing_footer_icon} /> Performance Analytics</div>
            </div>
        </div>
    );
}