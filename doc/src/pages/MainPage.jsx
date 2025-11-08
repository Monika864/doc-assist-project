// src/pages/MainPage.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import TopNavMain from "../components/TopNavMain";
import SideNav from "../components/SideNav";
import "../styles/MainPage.css";

import Home from "./Home";
import Schemes from "./Schemes";
import Locate from "./Locate";
import Help from "./Help";
import Account from "./Account";
import Dashboard from "./Dashboard";
import Documents from "./Documents";
import Eligibility from "./Eligibility";
import Tracking from "./Tracking";
import Payments from "./Payments";
import Feedback from "./Feedback";
import Profile from "./Profile";
import Offline from "./Offline";
import Benefits from "./Benefits";
import AiAssist from "./AiAssist";
import Support from "./Support";

const MainPage = ({ onLogout }) => {
  return (
    <div className="main-layout">
      <TopNavMain onLogout={onLogout} />
      <div className="content-area">
        <SideNav />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/locate" element={<Locate />} />
            <Route path="/help" element={<Help />} />
            <Route path="/account" element={<Account />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/eligibility" element={<Eligibility />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/offline" element={<Offline />} />
            <Route path="/benefits" element={<Benefits />} />
            <Route path="/ai-assist" element={<AiAssist />} />
            <Route path="/support" element={<Support />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default MainPage;