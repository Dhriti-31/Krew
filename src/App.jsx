import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { ConnectionsProvider } from "./context/ConnectionsContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import Students from "./pages/Students";
import Teams from "./pages/Teams";
import Saved from "./pages/Saved";
import Showcase from "./pages/Showcase";
import Profile from "./pages/Profile";
import CreateProject from "./pages/CreateProject";
import SubmitProject from "./pages/SubmitProject";
import StudentProfile from "./pages/StudentProfile";
import Connections from "./pages/Connections";
import TeamWorkspace from "./pages/TeamWorkspace";
import Communities from "./pages/Communities";
import CommunityWorkspace from "./pages/CommunityWorkspace";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full bg-[#B9EF80] text-[#172016] shadow-lg flex items-center justify-center text-xl hover:scale-110 transition"    
    >
    {theme === "light" ? "☾" : "☀"}
    </button>
  );
}

function App() {
  return (
    <ThemeProvider>
    <ConnectionsProvider>
    <BrowserRouter>
     <ThemeToggle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/students" element={<Students />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/projects/create" element={<CreateProject />} />
        <Route path="/projects/submit" element={<SubmitProject />} />
        <Route path="/students/:studentId" element={<StudentProfile />} />
        <Route path="/students/:studentId" element={<StudentProfile />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/teams/:teamId" element={<TeamWorkspace />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/communities/:communityId" element={<CommunityWorkspace />}/>      </Routes>
      </BrowserRouter>
      </ConnectionsProvider>
      </ThemeProvider>
  );
}

export default App;