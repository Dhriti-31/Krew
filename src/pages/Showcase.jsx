
import { useState } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Campus Lost & Found",
    description: "A smarter way for students to report, discover and recover lost belongings around campus.",
    category: "Web Development",
    status: "Completed",
    tech: ["React", "JavaScript", "Firebase"],
    team: ["D", "A", "R"],
    author: "Aarav Sharma",
    icon: "🔎",
    color: "from-emerald-100 to-green-50",
  },
  {
    id: 2,
    title: "MindMate AI",
    description: "An AI-powered study companion that helps students plan, learn and stay productive.",
    category: "AI / ML",
    status: "In Progress",
    tech: ["Python", "TensorFlow", "Flask"],
    team: ["M", "K", "S"],
    author: "Meera Patel",
    icon: "🧠",
    color: "from-purple-100 to-violet-50",
  },
  {
    id: 3,
    title: "Campus Bus Tracker",
    description: "A real-time campus transportation tracker designed to make everyday travel easier.",
    category: "Mobile App",
    status: "Completed",
    tech: ["React Native", "Firebase"],
    team: ["R", "P", "D", "A"],
    author: "Rohan Mehta",
    icon: "🚌",
    color: "from-blue-100 to-sky-50",
  },
  {
    id: 4,
    title: "Green Campus",
    description: "A student-led initiative to track waste, encourage recycling and promote sustainability.",
    category: "Social Impact",
    status: "In Progress",
    tech: ["HTML", "CSS", "JavaScript"],
    team: ["I", "N"],
    author: "Ishita Roy",
    icon: "🌱",
    color: "from-lime-100 to-green-50",
  },
  {
    id: 5,
    title: "SkillSwap",
    description: "A peer-to-peer platform where students exchange skills and learn from one another.",
    category: "Web Development",
    status: "Completed",
    tech: ["React", "Node.js", "MongoDB"],
    team: ["K", "A", "M"],
    author: "Kabir Singh",
    icon: "🤝",
    color: "from-orange-100 to-amber-50",
  },
  {
    id: 6,
    title: "NoteNest",
    description: "A collaborative library for sharing lecture notes, resources and study material.",
    category: "Productivity",
    status: "In Progress",
    tech: ["Python", "Django", "PostgreSQL"],
    team: ["S", "D"],
    author: "Sneha Das",
    icon: "📚",
    color: "from-pink-100 to-rose-50",
  },
];

function Showcase() {
  const [search, setSearch] = useState("");

  const [userProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("krewShowcaseProjects")) || [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("All Projects");

  const filters = [
    "All Projects",
    "Web Development",
    "AI / ML",
    "Mobile App",
    "Productivity",
    "Social Impact",
  ];

  const allProjects = [...userProjects, ...projects];

  const filteredProjects = allProjects.filter((project) => {
    const text = `${project.title} ${project.description} ${project.tech.join(" ")} ${project.author}`.toLowerCase();

    const matchesSearch = text.includes(search.toLowerCase());
    const matchesFilter =
      filter === "All Projects" || project.category === filter;

    return matchesSearch && matchesFilter;
  });

  const completedCount = allProjects.filter(
    (project) => project.status === "Completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/dashboard" className="text-2xl font-bold shrink-0">
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-gray-500 dark:text-[#A1ADA3]">
            <Link to="/dashboard" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">Dashboard</Link>
            <Link to="/explore" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">Explore Ideas</Link>
            <Link to="/students" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">Collaborators</Link>
            <Link to="/teams" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">My Teams</Link>
            <span className="text-[#4D946F] dark:text-[#B9EF80]">Showcase</span>

            <Link
              to="/profile"
              className="w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold"
            >
              D
            </Link>
          </div>

          <Link
            to="/profile"
            className="md:hidden w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold"
          >
            D
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
              MADE BY STUDENTS, BUILT TOGETHER
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              The Krew Showcase.
            </h1>

            <p className="text-gray-500 dark:text-[#A1ADA3] mt-3 text-base sm:text-lg">
              Ideas become projects. Projects become something bigger.
            </p>
          </div>

          <Link
            to="/projects/submit"
            className="inline-flex items-center gap-2 bg-[#477F60] dark:bg-[#B9EF80] hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-6 py-3 rounded-xl text-sm font-semibold transition"
          >
            + Submit Your Project
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-6 transition-colors">
            <p className="text-3xl font-bold">{String(allProjects.length).padStart(2, "0")}</p>
            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-2">Featured Projects</p>
          </div>

          <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-6 transition-colors">
            <p className="text-3xl font-bold">{String(completedCount).padStart(2, "0")}</p>
            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-2">Completed Projects</p>
          </div>

          <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-6 transition-colors">
            <p className="text-3xl font-bold">18</p>
            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-2">Student Contributors</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 mb-8 transition-colors">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects, technologies or creators..."
            className="w-full bg-[#F7FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#344136] rounded-xl px-5 py-4 outline-none focus:border-[#8DBFA2] dark:focus:border-[#8DBB79] text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] transition"
          />

          <div className="flex flex-wrap gap-3 mt-5">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition ${
                  filter === item
                    ? "bg-[#DFF0E5] text-[#397653] dark:bg-[#304532] dark:text-[#B9EF80]"
                    : "bg-gray-50 dark:bg-[#202A22] text-gray-500 dark:text-[#A1ADA3] hover:bg-gray-100 dark:hover:bg-[#293B2C]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Project List Heading */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Explore student projects</h2>

          <span className="text-sm text-gray-400 dark:text-[#89998B]">
            {filteredProjects.length} projects
          </span>
        </div>

        {/* Project Cards */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-[#1A231C] rounded-2xl border border-gray-100 dark:border-[#2D3A2F] overflow-hidden hover:shadow-xl hover:shadow-green-900/5 dark:hover:shadow-black/20 hover:-translate-y-1 transition duration-300"
              >
                {/* Project Illustration */}
                <div className={`h-40 bg-gradient-to-br ${project.color} dark:from-[#293B2C] dark:to-[#1C2920] flex items-center justify-center`}>
                  <div className="w-20 h-20 rounded-3xl bg-white/80 dark:bg-[#344536]/90 backdrop-blur flex items-center justify-center text-4xl shadow-sm">
                    {project.icon}
                  </div>
                </div>

                <div className="p-5 sm:p-6">

                  {/* Category and Status */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-medium bg-[#F0F7F2] dark:bg-[#293B2C] text-[#548A69] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
                      {project.category}
                    </span>

                    <span
                      className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                        project.status === "Completed"
                          ? "bg-green-50 text-green-700 dark:bg-[#263D2A] dark:text-[#A8E6AE]"
                          : "bg-amber-50 text-amber-700 dark:bg-[#40351F] dark:text-[#F4CD83]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mt-5">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-[#A1ADA3] leading-6 mt-2 min-h-[72px]">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs border border-gray-100 dark:border-[#344136] text-gray-500 dark:text-[#A1ADA3] px-3 py-1.5 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Creator and Team */}
                  <div className="border-t border-gray-100 dark:border-[#2D3A2F] mt-6 pt-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400 dark:text-[#89998B]">
                        Created by
                      </p>

                      <p className="text-sm font-semibold mt-1">
                        {project.author}
                      </p>
                    </div>

                    <div className="flex items-center">
                      {project.team.map((member, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 rounded-full bg-[#DDF0E4] dark:bg-[#304532] border-2 border-white dark:border-[#1A231C] flex items-center justify-center text-xs font-bold text-[#397653] dark:text-[#B9EF80]"
                          style={{ marginLeft: index === 0 ? 0 : -8 }}
                        >
                          {member}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full mt-5 py-3 border border-[#B9D8C4] dark:border-[#526B50] text-[#548A69] dark:text-[#B9EF80] hover:bg-[#F0F7F2] dark:hover:bg-[#293B2C] rounded-xl text-sm font-semibold transition">
                    View Project →
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white dark:bg-[#1A231C] rounded-2xl border border-gray-100 dark:border-[#2D3A2F] transition-colors">
            <p className="text-4xl mb-4">🔍</p>

            <p className="text-xl font-bold">No projects found</p>

            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-2">
              Try another search or category.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Showcase;