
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
      `${idea.title} ${idea.description} ${idea.skills.join(" ")}`.toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || idea.category === category;

    return matchesSearch && matchesCategory;
  });

  const removeIdea = (id) => {
    setIdeas((previous) => previous.filter((idea) => idea.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-gray-900">
      <nav className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between">
        <Link to="/dashboard" className="text-2xl font-bold">
          krew<span className="text-[#79B99A]">.</span>
        </Link>

        <div className="flex items-center gap-7 text-sm font-medium text-gray-500">
          <Link to="/dashboard" className="hover:text-[#4D946F]">Dashboard</Link>
          <Link to="/explore" className="hover:text-[#4D946F]">Explore Ideas</Link>
          <Link to="/students" className="hover:text-[#4D946F]">Find Collaborators</Link>
          <Link to="/teams" className="hover:text-[#4D946F]">My Teams</Link>
          <span className="text-[#4D946F]">Saved Ideas</span>
          <div className="w-9 h-9 rounded-full bg-[#DDF0E4] text-[#397653] flex items-center justify-center font-bold">
            D
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-5 mb-9">
          <div>
            <p className="text-sm font-semibold text-[#65A982] mb-3">
              YOUR PERSONAL COLLECTION
            </p>
            <h1 className="text-4xl font-bold tracking-tight">Saved Ideas</h1>
            <p className="text-gray-500 mt-3">
              Keep your favourite ideas close. Your next big project might be here.
            </p>
          </div>

          <Link
            to="/explore"
            className="bg-[#79B99A] hover:bg-[#609F80] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
          >
            + Explore Ideas
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-8">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your saved ideas..."
            className="w-full bg-[#F7FAF7] border border-gray-100 rounded-xl px-5 py-4 outline-none focus:border-[#8DBFA2] text-gray-800"
          />

          <div className="flex flex-wrap gap-3 mt-5">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  category === item
                    ? "bg-[#DFF0E5] text-[#397653]"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Your collection</h2>
          <span className="text-sm text-gray-400">
            {ideas.length} saved ideas
          </span>
        </div>

        {filteredIdeas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-green-900/5 hover:-translate-y-1 transition duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-[#EAF5ED] flex items-center justify-center text-2xl">
                    {idea.icon}
                  </div>

                  <button
                    onClick={() => removeIdea(idea.id)}
                    title="Remove from saved"
                    className="w-10 h-10 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition"
                  >
                    ♥
                  </button>
                </div>

                <div className="flex gap-2 mt-5 flex-wrap">
                  <span className="text-xs bg-[#F0F7F2] text-[#548A69] px-3 py-1.5 rounded-full">
                    {idea.category}
                  </span>
                  <span className="text-xs bg-gray-50 text-gray-500 px-3 py-1.5 rounded-full">
                    {idea.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-4">{idea.title}</h3>

                <p className="text-sm text-gray-500 leading-6 mt-2 min-h-[72px]">
                  {idea.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {idea.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs border border-gray-100 text-gray-500 px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="border-t border-gray-100 mt-6 pt-5 flex justify-between items-center">
                  <span className="text-xs text-gray-400">
                    {idea.members} teammates
                  </span>
                  <Link
                    to="/explore"
                    className="text-sm font-semibold text-[#548A69] hover:text-[#397653]"
                  >
                    Explore idea →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-2xl py-20 text-center">
            <div className="text-5xl mb-4">♡</div>
            <h3 className="text-xl font-bold">No saved ideas found</h3>
            <p className="text-gray-400 text-sm mt-2">
              Save an idea from Explore Ideas to see it here.
            </p>
            <Link
              to="/explore"
              className="inline-block mt-6 bg-[#79B99A] text-white px-6 py-3 rounded-xl text-sm font-semibold"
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
