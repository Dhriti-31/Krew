
import { useState } from "react";
import { Link } from "react-router-dom";

const initialIdeas = [
  {
    id: 1,
    title: "Campus Lost & Found",
    category: "Web Development",
    level: "Beginner",
    description: "A platform where students can report and find lost belongings across campus.",
    skills: ["React", "JavaScript", "CSS"],
    icon: "🔎",
    members: 3,
  },
  {
    id: 2,
    title: "AI Study Planner",
    category: "AI / ML",
    level: "Intermediate",
    description: "An intelligent study planner that creates personalized schedules for students.",
    skills: ["Python", "Machine Learning", "AI"],
    icon: "🧠",
    members: 2,
  },
  {
    id: 3,
    title: "Campus Bus Tracker",
    category: "Mobile App",
    level: "Intermediate",
    description: "Track campus buses and get estimated arrival times in real time.",
    skills: ["React Native", "Firebase"],
    icon: "🚌",
    members: 4,
  },
];

function Saved() {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Web Development", "AI / ML", "Mobile App"];

  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      `${idea.title} ${idea.description} ${idea.skills.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || idea.category === category;

    return matchesSearch && matchesCategory;
  });

  const removeIdea = (id) => {
    setIdeas((previous) => previous.filter((idea) => idea.id !== id));
  };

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
            <Link to="/students" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">Find Collaborators</Link>
            <Link to="/teams" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">My Teams</Link>
            <span className="text-[#4D946F] dark:text-[#B9EF80]">Saved Ideas</span>

            <div className="w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold">
              D
            </div>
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
        <div className="flex flex-wrap items-center justify-between gap-5 mb-9">
          <div>
            <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
              YOUR PERSONAL COLLECTION
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Saved Ideas
            </h1>

            <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
              Keep your favourite ideas close. Your next big project might be here.
            </p>
          </div>

          <Link
            to="/explore"
            className="bg-[#79B99A] dark:bg-[#B9EF80] hover:bg-[#609F80] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-6 py-3 rounded-xl text-sm font-semibold transition"
          >
            + Explore Ideas
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-[#1A231C] rounded-2xl border border-gray-100 dark:border-[#2D3A2F] p-5 mb-8 transition-colors">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your saved ideas..."
            className="w-full bg-[#F7FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#344136] rounded-xl px-5 py-4 outline-none focus:border-[#8DBFA2] dark:focus:border-[#8DBB79] text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] transition"
          />

          <div className="flex flex-wrap gap-3 mt-5">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  category === item
                    ? "bg-[#DFF0E5] text-[#397653] dark:bg-[#304532] dark:text-[#B9EF80]"
                    : "bg-gray-50 dark:bg-[#202A22] text-gray-500 dark:text-[#A1ADA3] hover:bg-gray-100 dark:hover:bg-[#293B2C]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Collection Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Your collection</h2>

          <span className="text-sm text-gray-400 dark:text-[#89998B]">
            {ideas.length} saved ideas
          </span>
        </div>

        {/* Saved Ideas */}
        {filteredIdeas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 sm:p-6 hover:shadow-lg hover:shadow-green-900/5 dark:hover:shadow-black/20 hover:-translate-y-1 transition duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-[#EAF5ED] dark:bg-[#293B2C] flex items-center justify-center text-2xl">
                    {idea.icon}
                  </div>

                  <button
                    onClick={() => removeIdea(idea.id)}
                    title="Remove from saved"
                    aria-label={`Remove ${idea.title} from saved ideas`}
                    className="w-10 h-10 rounded-xl bg-red-50 dark:bg-[#382526] text-red-400 dark:text-[#F08B8B] hover:bg-red-100 dark:hover:bg-[#4A292B] transition"
                  >
                    ♥
                  </button>
                </div>

                {/* Category and Level */}
                <div className="flex gap-2 mt-5 flex-wrap">
                  <span className="text-xs bg-[#F0F7F2] dark:bg-[#293B2C] text-[#548A69] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
                    {idea.category}
                  </span>

                  <span className="text-xs bg-gray-50 dark:bg-[#29312B] text-gray-500 dark:text-[#B5C0B3] px-3 py-1.5 rounded-full">
                    {idea.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-4">
                  {idea.title}
                </h3>

                <p className="text-sm text-gray-500 dark:text-[#A1ADA3] leading-6 mt-2 min-h-[72px]">
                  {idea.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {idea.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs border border-gray-100 dark:border-[#344136] text-gray-500 dark:text-[#A1ADA3] px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="border-t border-gray-100 dark:border-[#2D3A2F] mt-6 pt-5 flex justify-between items-center">
                  <span className="text-xs text-gray-400 dark:text-[#89998B]">
                    {idea.members} teammates
                  </span>

                  <Link
                    to="/explore"
                    className="text-sm font-semibold text-[#548A69] dark:text-[#B9EF80] hover:text-[#397653] dark:hover:text-[#CDF9A0]"
                  >
                    Explore idea →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl py-20 text-center transition-colors">
            <div className="text-5xl mb-4 text-[#79B99A] dark:text-[#B9EF80]">
              ♡
            </div>

            <h3 className="text-xl font-bold">
              No saved ideas found
            </h3>

            <p className="text-gray-400 dark:text-[#89998B] text-sm mt-2">
              Save an idea from Explore Ideas to see it here.
            </p>

            <Link
              to="/explore"
              className="inline-block mt-6 bg-[#79B99A] dark:bg-[#B9EF80] hover:bg-[#609F80] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-6 py-3 rounded-xl text-sm font-semibold transition"
            >
              Discover ideas
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

export default Saved;