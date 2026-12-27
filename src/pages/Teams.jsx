
import { Link } from "react-router-dom";

const teams = [
  {
    name: "Campus Lost & Found",
    category: "Web Development",
    description: "A platform to help students find their lost belongings across campus.",
    role: "Team Lead",
    status: "In Progress",
    progress: 72,
    members: ["D", "A", "R", "S"],
    color: "bg-emerald-100 text-emerald-700",
    accent: "bg-emerald-400",
  },
  {
    name: "Smart Campus",
    category: "AI / Machine Learning",
    description: "Making campus life smarter with AI-powered solutions.",
    role: "Team Member",
    status: "In Progress",
    progress: 45,
    members: ["M", "K", "D"],
    color: "bg-blue-100 text-blue-700",
    accent: "bg-blue-400",
  },
  {
    name: "StudySync",
    category: "Productivity",
    description: "A collaborative space to share notes and study resources.",
    role: "Team Member",
    status: "In Progress",
    progress: 28,
    members: ["P", "D", "A", "N", "R"],
    color: "bg-purple-100 text-purple-700",
    accent: "bg-purple-400",
  },
];

function Teams() {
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
          <span className="text-[#4D946F]">My Teams</span>
          <div className="w-9 h-9 rounded-full bg-[#DDF0E4] text-[#397653] flex items-center justify-center font-bold">
            D
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#65A982] mb-3">
              YOUR COLLABORATION SPACE
            </p>
            <h1 className="text-4xl font-bold tracking-tight">My Teams</h1>
            <p className="text-gray-500 mt-3">
              Keep track of your teams, projects and progress.
            </p>
          </div>

          <Link
            to="/explore"
            className="bg-[#79B99A] hover:bg-[#609F80] text-white px-6 py-3 rounded-xl font-semibold text-sm transition"
          >
            + Find a Project
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            ["03", "Total Teams"],
            ["02", "Active Projects"],
            ["01", "Team Led"],
          ].map(([number, label]) => (
            <div key={label} className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-3xl font-bold">{number}</p>
              <p className="text-sm text-gray-400 mt-2">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Your project teams</h2>
          <span className="text-sm text-gray-400">3 teams</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teams.map((team) => (
            <div
              key={team.name}
              className="bg-white rounded-2xl border border-gray-100 p-7 hover:shadow-lg hover:shadow-green-900/5 transition"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${team.color}`}>
                    {team.category}
                  </span>
                  <h3 className="text-xl font-bold mt-4">{team.name}</h3>
                </div>

                <span className="text-xs bg-[#EAF5ED] text-[#548A69] px-3 py-1.5 rounded-full whitespace-nowrap">
                  {team.status}
                </span>
              </div>

              <p className="text-sm text-gray-500 leading-6 mt-3">
                {team.description}
              </p>

              <div className="flex items-center justify-between mt-6">
                <div>
                  <p className="text-xs text-gray-400 mb-2">TEAM MEMBERS</p>
                  <div className="flex items-center">
                    {team.members.map((member, index) => (
                      <div
                        key={index}
                        className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold ${
                          index % 2 === 0
                            ? "bg-[#DDF0E4] text-[#397653]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                        style={{ marginLeft: index === 0 ? 0 : -9 }}
                      >
                        {member}
                      </div>
                    ))}
                    <span className="text-xs text-gray-400 ml-3">
                      {team.members.length} members
                    </span>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#548A69] bg-[#F0F7F2] px-3 py-2 rounded-lg">
                  {team.role}
                </span>
              </div>

              <div className="mt-7">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-500">Project progress</span>
                  <span className="font-bold">{team.progress}%</span>
                </div>

                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${team.accent}`}
                    style={{ width: `${team.progress}%` }}
                  />
                </div>
              </div>

              <div className="border-t border-gray-100 mt-6 pt-5 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {team.progress >= 70 ? "Almost there!" : "Keep building together"}
                </span>
                <button className="text-sm font-semibold text-[#548A69] hover:text-[#397653]">
                  View Team →
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Teams;
