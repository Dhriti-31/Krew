
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./../pages/Login";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" replace />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// function App() {
//   return (
//     <div className="min-h-screen bg-krew-dark text-white flex items-center justify-center">
//       <h1 className="text-5xl font-extrabold">
//         krew<span className="text-krew-purple">.</span>
//       </h1>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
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

      </Routes>
    </BrowserRouter>
  );
}

export default App;
