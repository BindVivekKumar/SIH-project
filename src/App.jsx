import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { ProfilePage } from "./components/ProfilePage";
import { InternshipMatching } from "./components/InternshipMatching";
import { SkillDevelopment } from "./components/SkillDevelopment";
import { ContestsAndPractice } from "./components/ContestsAndPractice";
import { CompanyInsights } from "./components/CompanyInsights";
import { WellbeingHub } from "./components/WellbeingHub";
import { Landing } from "./components/Landing";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { CareerRoadmap } from "./components/CareerRoadmap";
import { Mentorship } from "./components/Mentorship";

export default function App() {
  const [activeTab, setActiveTab] = useState("landing");
  const [loggedIn, setLoggedIn] = useState(false); // simple auth state

  const handleLogin = () => setLoggedIn(true);
  const handleLogout = () => {
    setLoggedIn(false);
    setActiveTab("landing");
  };

  const renderContent = () => {
    // If user is not logged in
    if (!loggedIn) {
      switch (activeTab) {
        case "landing":
          return <Landing setActiveTab={setActiveTab} />;
        case "login":
          return <Login onLogin={handleLogin} setActiveTab={setActiveTab} />;
        case "signup":
          return <Signup onLogin={handleLogin} setActiveTab={setActiveTab} />;
        default:
          return <Landing setActiveTab={setActiveTab} />;
      }
    }

    // Logged-in user views
    switch (activeTab) {
      case "home":
        return <Dashboard />;
      case "profile":
        return <ProfilePage />;
      case "internships":
        return <InternshipMatching />;
      case "skills":
        return <SkillDevelopment />;
      case "contests":
        return <ContestsAndPractice />;
      case "insights":
        return <CompanyInsights />;
      case "mentorship":
        return <Mentorship />;
      case "roadmap":
        return <CareerRoadmap />;
      case "wellbeing":
        return <WellbeingHub />;
      case "certificates":
        return (
          <div className="p-6 text-center">
            <h1 className="text-2xl font-semibold mb-2">Blockchain Certificates</h1>
            <p className="text-gray-600">Coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {loggedIn && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={handleLogout}
        />
      )}
      <div className="flex-1 overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
}
