
import { useState } from "react";
import { Link } from "react-router-dom";

const ideas = [
  {
    name: "Campus Lost & Found",
    description: "A smarter way for students to report lost belongings and help others find their missing items around campus.",
    level: "Beginner",
    skills: ["React", "Node.js", "MongoDB"],
    members: 2,
    open: true,
    category: "Campus Life",
    icon: "🔎",
    color: "bg-[#EAF3E7] dark:bg-[#243329]",
  },
  {
    name: "Campus Bus Tracker",
    description: "Track campus buses, check estimated arrival times and make everyday student commutes easier.",
    level: "Intermediate",
    skills: ["Python", "Firebase", "React"],
    members: 3,
    open: true,
    category: "Smart Campus",
    icon: "🚌",
    color: "bg-[#EAF1F8] dark:bg-[#252F3B]",
  },
  {
    name: "Hostel Mess Feedback",
    description: "A platform where hostel residents can rate meals, share feedback and suggest improvements.",
    level: "Beginner",
    skills: ["React", "MongoDB", "Node.js"],
    members: 1,
    open: true,
    category: "Campus Life",
    icon: "🍃",
    color: "bg-[#F1F3E5] dark:bg-[#30372A]",
  },
  {
    name: "Lecture Notes Exchange",
    description: "A collaborative space to upload, discover and exchange lecture notes and useful study resources.",
    level: "Intermediate",
    skills: ["React", "Express", "SQL"],
    members: 4,
    open: true,
    category: "Education",
    icon: "📚",
    color: "bg-[#F2EAF7] dark:bg-[#352A3D]",
  },
  {
    name: "Lab Slot Booker",
    description: "A simple laboratory reservation system that prevents scheduling conflicts and saves students time.",
    level: "Advanced",
    skills: ["Python", "Django", "SQL"],
    members: 3,
    open: false,
    category: "Smart Campus",
    icon: "🧪",
    color: "bg-[#F8EFE6] dark:bg-[#3B3026]",
  },
  {
    name: "Peer Tutoring Match",
    description: "Connect students who need academic help with peers who are confident in teaching those subjects.",
    level: "Intermediate",
    skills: ["Vue", "Firebase", "Python"],
    members: 2,
    open: true,
    category: "Education",
    icon: "🤝",
    color: "bg-[#E8F2EF] dark:bg-[#263832]",
  },
];

const filters = [
  "All Ideas",
  "Beginner",
  "Intermediate",
  "Advanced",
  "React",
  "Python",
  "Open Teams",
];

function Explore() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Ideas");
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleSave = (name) => {
    setSavedIdeas((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      `${idea.name} ${idea.description} ${idea.skills.join(" ")} ${idea.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All Ideas" ||
      idea.level === activeFilter ||
      idea.skills.includes(activeFilter) ||
      (activeFilter === "Open Teams" && idea.open);

    return matchesSearch && matchesFilter;
  });

  const navLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Explore Ideas", path: "/explore" },
    { name: "Find Collaborators", path: "/students" },
    { name: "My Teams", path: "/teams" },
  ];

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#17251C] dark:bg-[#101510] dark:text-[#EDF4EA] overflow-x-hidden transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-[#E7EDE7] dark:border-[#29352B] px-4 sm:px-6 lg:px-10 py-4 sm:py-5 transition-colors">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <Link to="/dashboard" className="text-2xl sm:text-3xl font-bold tracking-tight">
            krew<span className="text-[#69A878] dark:text-[#B9EF80]">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-9 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={
                  link.path === "/explore"
                    ? "text-[#5D9B6A] dark:text-[#B9EF80] whitespace-nowrap"
                    : "text-gray-500 dark:text-[#A1ADA3] hover:text-[#5D9B6A] dark:hover:text-[#B9EF80] whitespace-nowrap transition"
                }
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DCEFE0] dark:bg-[#304532] flex items-center justify-center text-[#47734F] dark:text-[#B9EF80] font-bold"
            >
              D
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl text-gray-700 dark:text-[#EDF4EA] p-1"
              aria-label="Toggle navigation"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-[#E7EDE7] dark:border-[#29352B] flex flex-col gap-4 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={
                  link.path === "/explore"
                    ? "text-[#5D9B6A] dark:text-[#B9EF80]"
                    : "text-gray-500 dark:text-[#A1ADA3] hover:text-[#5D9B6A] dark:hover:text-[#B9EF80]"
                }
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-10 lg:py-12">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-7 sm:mb-8">
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold">
              Explore Ideas
            </h1>
            <p className="text-gray-500 dark:text-[#A1ADA3] mt-2 text-sm sm:text-base">
              Pick a problem worth solving with a team.
            </p>
          </div>

          <Link
            to="/projects/create"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#477F60] dark:bg-[#B9EF80] hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-5 py-3 rounded-xl font-semibold text-sm transition"
          >
            + Post an Idea
          </Link>
        </div>

        {/* Search */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <span className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-xl text-gray-400 dark:text-[#829083]">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ideas, skills or tools..."
              className="w-full min-w-0 bg-white dark:bg-[#1A231C] border border-[#E1E9E1] dark:border-[#344136] rounded-2xl py-4 sm:py-5 pl-12 sm:pl-14 pr-4 sm:pr-5 text-sm sm:text-base text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] outline-none focus:border-[#83B78A] dark:focus:border-[#B9EF80] focus:ring-4 focus:ring-green-100 dark:focus:ring-[#263A2B] transition shadow-sm"
            />
          </div>
        </section>

        {/* Filters */}
        <section className="mb-8 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3 sm:flex-wrap sm:overflow-visible">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  activeFilter === filter
                    ? "bg-[#DCEFE0] border-[#B5D7BA] text-[#376C43] dark:bg-[#304532] dark:border-[#557B59] dark:text-[#B9EF80] shadow-sm"
                    : "bg-white dark:bg-[#1A231C] border-[#E1E9E1] dark:border-[#344136] text-[#69776C] dark:text-[#A1ADA3] hover:border-[#A7CDAE] hover:text-[#477B50] dark:hover:text-[#B9EF80]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Ideas Header */}
        <section className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-6 sm:mb-7">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#233428] dark:text-[#EDF4EA]">
              Ideas worth building
            </h2>
            <p className="text-sm text-[#89958A] dark:text-[#A1ADA3] mt-2">
              Find a project that matches your interests and skills.
            </p>
          </div>

          <span className="text-sm font-medium text-[#6F8072] dark:text-[#A1ADA3]">
            {filteredIdeas.length} ideas found
          </span>
        </section>

        {/* Project Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7">

          {filteredIdeas.map((idea) => (
            <article
              key={idea.name}
              className="group min-w-0 bg-white dark:bg-[#1A231C] border border-[#E3EBE3] dark:border-[#2D3A2F] rounded-2xl sm:rounded-3xl overflow-hidden hover:shadow-[0_18px_45px_rgba(62,120,72,0.12)] dark:hover:shadow-black/20 hover:border-[#B7D8BB] dark:hover:border-[#557B59] transition-all duration-300"
            >
              <div className="h-1.5 bg-gradient-to-r from-[#A8D5AE] via-[#C5E5C8] to-[#E5F1E4]" />

              <div className="p-5 sm:p-7">

                {/* Card Top */}
                <div className="flex justify-between items-start mb-5 sm:mb-6">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 ${idea.color} rounded-2xl flex items-center justify-center text-2xl`}>
                    {idea.icon}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(idea.name)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center text-xl transition ${
                      savedIdeas.includes(idea.name)
                        ? "bg-[#E1F0E3] border-[#B8D8BD] text-[#4D8B59] dark:bg-[#304532] dark:border-[#557B59] dark:text-[#B9EF80]"
                        : "bg-white dark:bg-[#202A22] border-[#E7EEE7] dark:border-[#344136] text-gray-400 dark:text-gray-300 hover:bg-[#EDF6ED] dark:hover:bg-[#304532] hover:text-[#548D5D] dark:hover:text-[#B9EF80]"
                    }`}
                    aria-label={`Save ${idea.name}`}
                  >
                    {savedIdeas.includes(idea.name) ? "♥" : "♡"}
                  </button>
                </div>

                {/* Category and Level */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs font-semibold text-[#54805B] dark:text-[#B9EF80] bg-[#EDF6ED] dark:bg-[#293B2C] px-3 py-1.5 rounded-full">
                    {idea.category}
                  </span>

                  <span className="text-xs font-semibold text-[#8A7951] dark:text-[#D8C58E] bg-[#F6F2E8] dark:bg-[#393426] px-3 py-1.5 rounded-full">
                    {idea.level}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#243529] dark:text-[#EDF4EA] group-hover:text-[#548D5D] dark:group-hover:text-[#B9EF80] transition break-words">
                  {idea.name}
                </h3>

                <p className="text-sm text-[#7B897D] dark:text-[#A1ADA3] leading-6 mt-3 min-h-0 sm:min-h-[96px]">
                  {idea.description}
                </p>

                {/* Skills */}
                <div className="mt-5 sm:mt-6">
                  <p className="text-[11px] font-bold text-[#929E93] dark:text-[#89998B] uppercase tracking-widest mb-3">
                    Skills needed
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {idea.skills.map((skill, index) => (
                      <span
                        key={skill}
                        className={`px-3 py-2 rounded-xl text-xs font-medium ${
                          index % 2 === 0
                            ? "bg-[#EFF6EF] text-[#527A57] dark:bg-[#293B2C] dark:text-[#B9EF80]"
                            : "bg-[#F1F4EC] text-[#697B55] dark:bg-[#30392C] dark:text-[#C5D6A9]"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Team Info */}
                <div className="border-t border-[#EDF1ED] dark:border-[#2D3A2F] mt-6 sm:mt-7 pt-5 flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#EAF3EA] dark:bg-[#293B2C] flex items-center justify-center text-sm">
                      👥
                    </div>

                    <span className="text-xs text-[#718073] dark:text-[#A1ADA3]">
                      {idea.members} members
                    </span>
                  </div>

                  <span className={`text-xs font-semibold ${
                    idea.open
                      ? "text-[#579461] dark:text-[#B9EF80]"
                      : "text-gray-400 dark:text-gray-500"
                  }`}>
                    {idea.open ? "● Open team" : "● Team full"}
                  </span>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  className="w-full mt-5 sm:mt-6 bg-[#E5F1E6] dark:bg-[#304532] hover:bg-[#6DA979] dark:hover:bg-[#B9EF80] text-[#416F49] dark:text-[#B9EF80] hover:text-white dark:hover:text-[#172016] font-semibold py-3.5 rounded-xl text-sm transition-all duration-300"
                >
                  Explore project <span className="ml-1">↗</span>
                </button>

              </div>
            </article>
          ))}

        </section>

        {/* Empty State */}
        {filteredIdeas.length === 0 && (
          <div className="bg-white dark:bg-[#1A231C] border border-[#E4EBE4] dark:border-[#2D3A2F] rounded-3xl text-center py-16 sm:py-20 px-5">
            <div className="text-4xl mb-4">🌱</div>
            <h3 className="text-xl font-bold text-[#26372A] dark:text-[#EDF4EA]">
              No ideas found
            </h3>
            <p className="text-gray-500 dark:text-[#A1ADA3] mt-2 text-sm">
              Try another keyword or filter.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All Ideas");
              }}
              className="mt-5 text-[#5B9967] dark:text-[#B9EF80] font-semibold text-sm hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default Explore;
