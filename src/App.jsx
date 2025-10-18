import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import SiHLoginPage from "./components/Login.jsx";
import Registration from "./components/Registration.jsx";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/Home.jsx";
import LearningModule from "./pages/Learning.jsx";
import Drills from "./pages/Drills";
import Dashboard from "./pages/Dashboard";
import Region from "./pages/Region";
import Settings from "./pages/settings.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("login"); // 'login' or 'registration'

  const handleSignIn = ({ role, username }) => {
    console.log("Logged in:", role, username);
    setIsLoggedIn(true);
  };

  const handleNavigateToRegister = () => {
    setCurrentPage("registration");
  };

  const handleNavigateToLogin = () => {
    setCurrentPage("login");
  };

  // ✅ NEW FUNCTION — Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("login");
  };

  // ✅ Agar login nahi hua hai to login/registration page dikhao
  if (!isLoggedIn) {
    if (currentPage === "registration") {
      return <Registration onNavigateToLogin={handleNavigateToLogin} />;
    }
    return (
      <SiHLoginPage
        onSignIn={handleSignIn}
        onNavigateToRegister={handleNavigateToRegister}
      />
    );
  }

  // ✅ Agar login ho gaya hai to main app dikhao
  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        {/* ✅ Sidebar me logout handler pass kiya */}
        <Sidebar onLogout={handleLogout} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="overflow-y-auto flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/learning" element={<LearningModule />} />
              <Route path="/drills" element={<Drills />} />
              <Route path="/region" element={<Region />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
              {/* Agar user galat route pe gaya to default HomePage dikhe */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
