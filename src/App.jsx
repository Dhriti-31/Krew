
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { ConnectionsProvider } from "./context/ConnectionsContext";
import { useAuth } from "./context/AuthContext";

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

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAF7] dark:bg-[#101510] text-[#477A55] dark:text-[#B9EF80]">
        Checking authentication...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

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
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
            <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
            <Route path="/students/:studentId" element={<ProtectedRoute><StudentProfile /></ProtectedRoute>} />
            <Route path="/teams" element={<ProtectedRoute><Teams /></ProtectedRoute>} />
            <Route path="/teams/:teamId" element={<ProtectedRoute><TeamWorkspace /></ProtectedRoute>} />
            <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
            <Route path="/showcase" element={<ProtectedRoute><Showcase /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/projects/create" element={<ProtectedRoute><CreateProject /></ProtectedRoute>} />
            <Route path="/projects/submit" element={<ProtectedRoute><SubmitProject /></ProtectedRoute>} />
            <Route path="/connections" element={<ProtectedRoute><Connections /></ProtectedRoute>} />
            <Route path="/communities" element={<ProtectedRoute><Communities /></ProtectedRoute>} />
            <Route path="/communities/:communityId" element={<ProtectedRoute><CommunityWorkspace /></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ConnectionsProvider>
    </ThemeProvider>
  );
}

export default App;
