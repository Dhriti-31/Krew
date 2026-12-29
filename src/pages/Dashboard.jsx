
import { useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: "⌂", path: "/dashboard" },
    { name: "Explore Ideas", icon: "✧", path: "/explore" },
    { name: "Find Collaborators", icon: "◎", path: "/students" },
    { name: "My Teams", icon: "♧", path: "/teams" },
    { name: "Saved Ideas", icon: "♡", path: "/saved" },
    { name: "Showcase", icon: "✦", path: "/showcase" },
    { name: "My Profile", icon: "◉", path: "/profile" },
  ];

  const projects = [
    {
      name: "Campus Lost & Found",
      description: "Help students find their lost belongings around campus.",
      skills: ["React", "Node.js"],
      level: "Beginner",
      members: "2 / 5",
      icon: "🔎",
      color: "bg-[#EAF3E7]",
    },
    {
      name: "Campus Bus Tracker",
      description: "A smart way to track campus buses and arrival times.",
      skills: ["Python", "Firebase"],
      level: "Intermediate",
      members: "3 / 5",
      icon: "🚌",
      color: "bg-[#EAF1F8]",
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#17251C]">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-[#E7EDE7] p-6 flex-col fixed inset-y-0 left-0 z-30">
        <Link to="/dashboard" className="text-3xl font-bold mb-12">
          krew<span className="text-[#69A878]">.</span>
        </Link>

        <p className="text-xs font-bold tracking-widest text-[#A0AAA1] mb-5">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                item.name === "Dashboard"
                  ? "bg-[#E5F1E6] text-[#477B50]"
                  : "text-[#778278] hover:bg-[#F2F7F2] hover:text-[#477B50]"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto border-t border-[#EAEFEA] pt-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#DCEFE0] flex items-center justify-center text-[#47734F] font-bold">
              D
            </div>
            <div>
              <p className="text-sm font-semibold">Dhriti Vashist</p>
              <p className="text-xs text-[#929D93]">Student · KIIT</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b border-[#E7EDE7] sticky top-0 z-40">
        <div className="px-5 py-4 flex items-center justify-between">
          <Link to="/dashboard" className="text-3xl font-bold">
            krew<span className="text-[#69A878]">.</span>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="w-11 h-11 rounded-xl bg-[#EDF5ED] text-[#477B50] flex items-center justify-center text-2xl"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="px-5 pb-5 space-y-2 border-t border-[#EDF1ED] pt-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={closeMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  item.name === "Dashboard"
                    ? "bg-[#E5F1E6] text-[#477B50]"
                    : "text-[#778278] hover:bg-[#F2F7F2]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}

            <div className="flex items-center gap-3 border-t border-[#EAEFEA] pt-4 mt-4">
              <div className="w-10 h-10 rounded-full bg-[#DCEFE0] flex items-center justify-center text-[#47734F] font-bold">
                D
              </div>
              <div>
                <p className="text-sm font-semibold">Dhriti Vashist</p>
                <p className="text-xs text-[#929D93]">Student · KIIT</p>
              </div>
            </div>
          </nav>
        )}
      </div>

      {/* Main Content */}
      <main className="md:ml-64 min-w-0 px-4 sm:px-6 lg:px-10 py-6 sm:py-8">

        {/* Topbar */}
        <header className="flex justify-between items-center mb-7 sm:mb-10 gap-3">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-[#89958A]">
              Tuesday, December 29, 2026
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button className="w-10 h-10 bg-white border border-[#E4EBE4] rounded-full text-gray-500">
              ♧
            </button>
            <div className="w-10 h-10 rounded-full bg-[#DCEFE0] flex items-center justify-center text-[#47734F] font-bold">
              D
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#E3F0E3] via-[#EDF5E9] to-[#F2F6EA] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-11 mb-8 sm:mb-9 border border-[#DFEBDD]">

          <div className="absolute -right-10 -top-20 w-72 h-72 bg-white/40 rounded-full blur-2xl" />

          <div className="relative max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#64936B]">
              YOUR CREATIVE SPACE
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 leading-tight">
              Hey, Dhriti! 👋
              <br />
              Ready to build something amazing?
            </h2>

            <p className="text-sm sm:text-base text-[#718274] mt-4 leading-7 max-w-xl">
              Your next big idea deserves the right people.
              Discover projects, connect with collaborators and
              turn your ideas into reality.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6">
              <Link
                to="/projects/create"
                className="inline-flex justify-center items-center gap-2 bg-[#477F60] hover:bg-[#35694D] text-white px-6 py-3 rounded-xl font-semibold text-sm transition"
              >
                + Create Project
              </Link>

              <Link
                to="/explore"
                className="inline-flex justify-center items-center bg-[#60976B] hover:bg-[#4F855A] text-white px-6 py-3 rounded-xl text-sm font-semibold transition shadow-sm"
              >
                Explore ideas ↗
              </Link>
            </div>
          </div>

          <div className="absolute right-12 bottom-8 text-8xl opacity-20 hidden lg:block">
            🌱
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-9 sm:mb-11">
          {[
            { number: "02", label: "Active Teams", icon: "♧" },
            { number: "05", label: "Ideas Explored", icon: "✧" },
            { number: "03", label: "Pending Requests", icon: "◎" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#E5ECE5] rounded-2xl p-5 sm:p-6 hover:shadow-md hover:shadow-green-900/5 transition"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#89958A]">{stat.label}</p>
                <span className="w-10 h-10 rounded-xl bg-[#EDF5ED] text-[#64936B] flex items-center justify-center text-xl">
                  {stat.icon}
                </span>
              </div>
              <h3 className="text-3xl font-bold mt-4">{stat.number}</h3>
            </div>
          ))}
        </section>

        {/* Recommended Projects */}
        <section className="mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-6">
            <div>
              <h2 className="text-xl font-bold">Picked for you</h2>
              <p className="text-sm text-[#89958A] mt-1">
                Projects you might love working on.
              </p>
            </div>

            <Link to="/explore" className="text-sm font-semibold text-[#60976B] hover:underline self-start sm:self-auto">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {projects.map((project) => (
              <div
                key={project.name}
                className="min-w-0 bg-white border border-[#E5ECE5] rounded-2xl p-5 sm:p-6 hover:shadow-lg hover:shadow-green-900/5 transition duration-300"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className={`w-12 h-12 shrink-0 ${project.color} rounded-xl flex items-center justify-center text-2xl`}>
                    {project.icon}
                  </div>

                  <span className="bg-[#EFF6EF] text-[#598260] px-3 py-1.5 rounded-full text-xs font-semibold">
                    {project.level}
                  </span>
                </div>

                <h3 className="text-lg font-bold mt-5">
                  {project.name}
                </h3>

                <p className="text-sm text-[#849085] mt-2 leading-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#F0F5EF] text-[#5E795F] px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="border-t border-[#EDF1ED] mt-6 pt-4 flex flex-wrap justify-between items-center gap-3">
                  <span className="text-xs text-[#89958A]">
                    👥 {project.members} members
                  </span>

                  <Link to="/explore" className="text-sm font-semibold text-[#60976B] hover:underline">
                    View project →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-5">Recent activity</h2>

          <div className="bg-white border border-[#E5ECE5] rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EDF5ED] flex items-center justify-center text-lg">
                ✧
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  You explored <strong>Campus Lost & Found</strong>
                </p>
                <p className="text-xs text-[#A0AAA1] mt-1">Recently</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-[#F2F2E8] flex items-center justify-center text-lg">
                ♧
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  Welcome to the Krew community!
                </p>
                <p className="text-xs text-[#A0AAA1] mt-1">Recently</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#E5ECE5] pt-6 mt-10 text-xs text-[#9AA59B] flex flex-col sm:flex-row justify-between gap-2">
          <p>krew. — Find your people. Build your ideas.</p>
          <p>Made for creators.</p>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
