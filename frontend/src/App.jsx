import { BrowserRouter, Routes, Route, Navigate, } from "react-router-dom";
import "./app.css";
import Landing from "./Pages/Landing";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/Dashboard";
import StartInterview from "./Pages/StartInterview";
import Resume from "./Pages/Resume";
import Profile from "./Pages/Profile";
import InterviewHistory from "./Pages/InterviewHistory";
import Retake from "./Pages/Retake";
import ViewReport from "./Pages/ViewReport";
import Logout from "./Pages/Logout";
import CreateResume from "./Pages/CreateResume";



function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/landing" replace />} />

        <Route path="/landing" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/interview" element={<StartInterview />} />

        <Route path="/resume" element={<Resume />} />

        <Route path="/createResume" element={<CreateResume />} />

        <Route path="/retake/:interviewId" element={<Retake />} />

        <Route path="/history" element={<InterviewHistory />} />

        <Route path="/viewReport/:interviewId" element={<ViewReport />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/logout" element={<Logout />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;