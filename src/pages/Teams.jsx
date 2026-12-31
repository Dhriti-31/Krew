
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
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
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
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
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
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
    accent: "bg-purple-400",
  },
];

function Teams() {
  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-6 md:px-8 py-5 flex items-center justify-between transition-colors">
        <Link to="/dashboard" className="text-2xl font-bold text-gray-900 dark:text-[#EDF4EA]">
          krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
        </Link>

        <div className="flex items-center gap-7 text-sm font-medium text-gray-500 dark:text-[#A1ADA3]">
          <Link to="/dashboard" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80] transition hidden sm:block">
            Dashboard
          </Link>
          <Link to="/explore" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80] transition hidden sm:block">
            Explore Ideas
          </Link>
          <Link to="/students" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80] transition hidden sm:block">
            Find Collaborators
          </Link>
          <span className="text-[#4D946F] dark:text-[#B9EF80] hidden sm:block">
            My Teams
          </span>
          <Link
            to="/profile"
            className="w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304A33] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold"
          >
            D
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-12">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
              YOUR COLLABORATION SPACE
            </p>
            <h1 className="text-4xl font-bold tracking-tight">
              My Teams
            </h1>
            <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
              Keep track of your teams, projects and progress.
            </p>
          </div>

          <Link
            to="/explore"
            className="bg-[#79B99A] dark:bg-[#B9EF80] hover:bg-[#609F80] dark:hover:bg-[#A5DF6C] text-white dark:text-[#172016] px-6 py-3 rounded-xl font-semibold text-sm transition"
          >
            + Find a Project
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            ["03", "Total Teams"],
            ["02", "Active Projects"],
            ["01", "Team Lead"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="bg-white dark:bg-[#171E18] border border-gray-100 dark:border-[#29352B] rounded-2xl p-6 transition-colors"
            >
              <p className="text-3xl font-bold">{number}</p>
              <p className="text-sm text-gray-400 dark:text-[#829083] mt-2">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Team section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Your project teams</h2>
          <span className="text-sm text-gray-400 dark:text-[#829083]">
            3 teams
          </span>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teams.map((team) => (
            <div
              key={team.name}
              className="bg-white dark:bg-[#171E18] rounded-2xl border border-gray-100 dark:border-[#29352B] p-6 md:p-7 hover:shadow-lg hover:shadow-green-900/5 dark:hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300"
            >

              {/* Card Header */}
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${team.color}`}>
                    {team.category}
                  </span>
                  <h3 className="text-xl font-bold mt-4">
                    {team.name}
                  </h3>
                </div>

                <span className="text-xs bg-[#EAF5ED] dark:bg-[#263B29] text-[#548A69] dark:text-[#B9EF80] px-3 py-1.5 rounded-full whitespace-nowrap">
                  {team.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 dark:text-[#A1ADA3] leading-6 mt-3">
                {team.description}
              </p>

              {/* Members */}
              <div className="flex items-center justify-between mt-6">
                <div>
                  <p className="text-xs text-gray-400 dark:text-[#829083] mb-2">
                    TEAM MEMBERS
                  </p>

                  <div className="flex items-center">
                    {team.members.map((member, index) => (
                      <div
                        key={index}
                        className={`w-9 h-9 rounded-full border-2 border-white dark:border-[#171E18] flex items-center justify-center text-xs font-bold ${
                          index % 2 === 0
                            ? "bg-[#DDF0E4] dark:bg-[#304A33] text-[#397653] dark:text-[#B9EF80]"
                            : "bg-gray-100 dark:bg-[#29352B] text-gray-600 dark:text-[#C5D1C5]"
                        }`}
                        style={{ marginLeft: index === 0 ? 0 : -9 }}
                      >
                        {member}
                      </div>
                    ))}

                    <span className="text-xs text-gray-400 dark:text-[#829083] ml-3">
                      {team.members.length} members
                    </span>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#548A69] dark:text-[#B9EF80] bg-[#F0F7F2] dark:bg-[#263B29] px-3 py-2 rounded-lg">
                  {team.role}
                </span>
              </div>

              {/* Progress */}
              <div className="mt-7">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-500 dark:text-[#A1ADA3]">
                    Project progress
                  </span>
                  <span className="font-bold">
                    {team.progress}%
                  </span>
                </div>

                <div className="w-full h-2.5 bg-gray-100 dark:bg-[#29352B] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${team.accent}`}
                    style={{ width: `${team.progress}%` }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-100 dark:border-[#29352B] mt-6 pt-5 flex items-center justify-between">
                <span className="text-xs text-gray-400 dark:text-[#829083]">
                  {team.progress >= 70
                    ? "Almost there!"
                    : "Keep building together"}
                </span>

                <Link
                to={`/teams/${team.name.toLowerCase().replaceAll(" ", "-")}`}
                className="text-sm font-semibold text-[#548A69] dark:text-[#B9EF80] hover:text-[#397653] dark:hover:text-white transition">
                View Team →
              </Link>
              </div>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Teams;
