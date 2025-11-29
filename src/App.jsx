import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./styles.css";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import CitizenDashboard from "./pages/CitizenDashboard";
import PoliticianDashboard from "./pages/PoliticianDashboard";
import ModeratorDashboard from "./pages/ModeratorDashboard";

// Features
import ReportIssue from "./features/citizen/ReportIssue";
import ViewUpdates from "./features/citizen/ViewUpdates";

import RespondIssue from "./features/politician/RespondIssue";
import PostUpdate from "./features/politician/PostUpdate";

import ManageUsers from "./features/admin/ManageUsers";

import MonitorChats from "./features/moderator/MonitorChats";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Auth Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboards */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/citizen" element={<CitizenDashboard />} />
        <Route path="/politician" element={<PoliticianDashboard />} />
        <Route path="/moderator" element={<ModeratorDashboard />} />

        {/* Citizen Features */}
        <Route path="/citizen/report" element={<ReportIssue />} />
        <Route path="/citizen/updates" element={<ViewUpdates />} />

        {/* Politician Features */}
        <Route path="/politician/respond" element={<RespondIssue />} />
        <Route path="/politician/post-update" element={<PostUpdate />} />

        {/* Admin Features */}
        <Route path="/admin/manage-users" element={<ManageUsers />} />

        {/* Moderator Features */}
        <Route path="/moderator/monitor" element={<MonitorChats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;