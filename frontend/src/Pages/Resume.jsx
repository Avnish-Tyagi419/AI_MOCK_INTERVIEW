import { useState } from "react";
import ResumeAnalysis from "../Components/ResumeAnalysis";
import Sidebar from "../Components/Sidebar";
import AnalysisReport from "../Components/AnalysisReport";

export default function Resume() {
    const [report, setReport] = useState(null);
    return (
        <div style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
            // overflow: "hidden"
        }}>
            <Sidebar />

            {report ? <AnalysisReport report={report} /> : <ResumeAnalysis report={report} setReport={setReport} />
            }

        </div>
    );
}