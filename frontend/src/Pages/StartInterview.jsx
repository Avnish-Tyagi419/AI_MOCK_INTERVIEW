import InterviewSetup from "../Components/InterviewSetup";
import Sidebar from "../Components/Sidebar";

export default function StartInterview() {
    return (
        <div style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
            // overflow: "hidden"
        }}>
            <Sidebar />
            <InterviewSetup />
        </div>
    );
}