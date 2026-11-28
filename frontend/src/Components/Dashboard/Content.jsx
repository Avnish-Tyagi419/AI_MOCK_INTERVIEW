import History from "../History";
import UserInfo from "./UserInfo";

export default function Content({ data, interviewData }) {
    return (
        <div style={{
            display: "flex",
            flex: 1,
            height: "100%",
            gap: "1.5rem",
            // overflow: "hidden",
            flexDirection: "column",
            padding: "1rem"
        }}>
            <UserInfo data={data} />

            <div style={{ height: "60%", width: "100%" }}>

                <History data={interviewData} incomplete={true} />
            </div>
        </div>
    );
}