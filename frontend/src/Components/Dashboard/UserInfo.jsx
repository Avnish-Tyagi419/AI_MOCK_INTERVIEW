import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import LeaderboardOutlinedIcon from '@mui/icons-material/LeaderboardOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import HourglassEmptyOutlinedIcon from '@mui/icons-material/HourglassEmptyOutlined';
import styles from "../../Styles/UserInfo.module.css";
import { useNavigate } from 'react-router-dom';

export default function UserInfo({ data }) {

    const navigate = useNavigate();

    return (
        <div className={styles.userInfo} >
            <div className={styles.greet}>

                <div>
                    <span>Welcome, {data && data.name}</span>
                    <p>Here's your interview overview</p>
                </div>
                <div>
                    <Button variant="contained" onClick={() => {
                        navigate("/interview")
                    }} startIcon={<AddIcon />}>
                        Start The Interview
                    </Button>
                </div>
            </div>
            <div className={styles.info}>
                <div>
                    <AssignmentOutlinedIcon style={{ backgroundColor: "rgba(0,0, 255,0.1)", borderRadius: "0.5rem", color: "#9623fc", fontSize: "3rem" }} />
                    <span>
                        <p>Total Interviews</p>
                        <p>{data && data.totalInterviews}</p>
                    </span>
                </div>
                <div>
                    <LeaderboardOutlinedIcon style={{ backgroundColor: "rgba(0,0, 255,0.1)", borderRadius: "0.5rem", color: "#9623fc", fontSize: "3rem" }} />
                    <span>
                        <p>Average Score</p>
                        <p>{data && data.averageScore}%</p>
                    </span>
                </div>
                <div>
                    <EmojiEventsOutlinedIcon style={{ backgroundColor: "rgba(0,255, 0,0.1)", borderRadius: "0.5rem", color: "green", fontSize: "3rem" }} />
                    <span>
                        <p>Best Score</p>
                        <p>{data && data.bestScore}%</p>
                    </span>
                </div>
                <div>
                    <HourglassEmptyOutlinedIcon style={{ backgroundColor: "rgba(0,0, 255,0.1)", borderRadius: "0.5rem", color: "#9623fc", fontSize: "3rem" }} />
                    <span>
                        <p>Incomplete Interview</p>
                        <p >{data && data.incompleteInterview}</p>
                    </span>
                </div>
            </div>
        </div>
    );
}