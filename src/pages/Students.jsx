
import { useState } from "react";
import { Link } from "react-router-dom";

const students = [
  {
    name: "Aarav Sharma",
    year: "2nd Year",
    branch: "CSE",
    initials: "AS",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    skills: ["React", "JavaScript", "UI/UX"],
    interests: "Web Development",
    projects: 3,
  },
  {
    name: "Ananya Das",
    year: "1st Year",
    branch: "CSE",
    initials: "AD",
    color: "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
    skills: ["Python", "Machine Learning", "C"],
    interests: "AI & Machine Learning",
    projects: 2,
  },
  {
    name: "Rohan Mehta",
    year: "2nd Year",
    branch: "CSE",
    initials: "RM",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    skills: ["Java", "Spring Boot", "SQL"],
    interests: "Backend Development",
    projects: 4,
  },
  {
    name: "Ishita Roy",
    year: "1st Year",
    branch: "IT",
    initials: "IR",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
    skills: ["Figma", "HTML", "CSS"],
    interests: "Design & Frontend",
    projects: 1,
  },
  {
    name: "Kabir Singh",
    year: "2nd Year",
    branch: "CSE",
    initials: "KS",
    color: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    skills: ["Python", "React", "Firebase"],
    interests: "Full Stack Development",
    projects: 3,
  },
  {
    name: "Meera Patel",
    year: "1st Year",
    branch: "CSE",
    initials: "MP",
    color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
    skills: ["JavaScript", "UI/UX", "Figma"],
    interests: "Product Design",
    projects: 2,
  },
];

function Students() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Students");
  const [connected, setConnected] = useState([]);

  const filters = [
    "All Students",
    "Frontend",
    "Backend",
    "AI / ML",
    "UI/UX",
  ];

  const filteredStudents = students.filter((student) => {
    const text = `${student.name} ${student.branch} ${student.skills.join(" ")} ${student.interests}`.toLowerCase();

    const matchesSearch = text.includes(search.toLowerCase());

    const matchesFilter =
      filter === "All Students" ||
      (filter === "Frontend" &&
        student.skills.some((skill) =>
          ["React", "JavaScript", "HTML", "CSS"].includes(skill)
        )) ||
      (filter === "Backend" &&
        student.skills.some((skill) =>
          ["Java", "Spring Boot", "SQL"].includes(skill)
        )) ||
      (filter === "AI / ML" &&
        student.skills.some((skill) =>
          ["Python", "Machine Learning"].includes(skill)
        )) ||
      (filter === "UI/UX" &&
        student.skills.some((skill) =>
          ["Figma", "UI/UX"].includes(skill)
        ));

    return matchesSearch && matchesFilter;
  });

  const toggleConnect = (name) => {
    setConnected((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/dashboard" className="text-2xl font-bold tracking-tight">
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-gray-500 dark:text-[#A1ADA3]">
            <Link to="/dashboard" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">
              Dashboard
            </Link>

            <Link to="/explore" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">
              Explore Ideas
            </Link>

            <span className="text-[#4D946F] dark:text-[#B9EF80]">
              Find Collaborators
            </span>

            <Link to="/teams" className="hover:text-[#4D946F] dark:hover:text-[#B9EF80]">
              My Teams
            </Link>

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
        <div className="mb-9">
          <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
            YOUR NEXT TEAMMATE IS HERE
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Find your people.
          </h1>

          <p className="text-gray-500 dark:text-[#A1ADA3] mt-3 text-base sm:text-lg">
            Discover talented students and build something extraordinary together.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 shadow-sm mb-8 transition-colors">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, skills or interests..."
            className="w-full bg-[#F7FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#344136] rounded-xl px-5 py-4 outline-none focus:border-[#8DBFA2] dark:focus:border-[#8DBB79] text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] transition"
          />

          <div className="flex flex-wrap gap-3 mt-5">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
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

        {/* Students Heading */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">
            Students you might like
          </h2>

          <span className="text-sm text-gray-400 dark:text-[#89998B]">
            {filteredStudents.length} students found
          </span>
        </div>

        {/* Student Cards */}
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredStudents.map((student) => (
              <div
                key={student.name}
                className="bg-white dark:bg-[#1A231C] rounded-2xl border border-gray-100 dark:border-[#2D3A2F] p-5 sm:p-6 hover:shadow-lg hover:shadow-green-900/5 dark:hover:shadow-black/20 hover:-translate-y-1 transition duration-300"
              >
                {/* Avatar and Verification */}
                <div className="flex items-start justify-between">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold ${student.color}`}>
                    {student.initials}
                  </div>

                  <span className="text-xs bg-[#F0F7F2] dark:bg-[#293B2C] text-[#548A69] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
                    KIIT Student
                  </span>
                </div>

                <h3 className="text-lg font-bold mt-5">
                  {student.name}
                </h3>

                <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1">
                  {student.year} · {student.branch}
                </p>

                {/* Skills */}
                <div className="mt-5">
                  <p className="text-xs font-semibold text-gray-400 dark:text-[#89998B] uppercase tracking-wider mb-2">
                    Skills
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {student.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-gray-50 dark:bg-[#202A22] border border-gray-100 dark:border-[#344136] text-gray-600 dark:text-[#B8C5B9] px-3 py-1.5 rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interests and Projects */}
                <div className="mt-5 pt-4 border-t border-gray-100 dark:border-[#2D3A2F] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-400 dark:text-[#89998B]">
                      Interested in
                    </p>

                    <p className="text-sm font-medium mt-1">
                      {student.interests}
                    </p>
                  </div>

                  <p className="text-xs text-gray-400 dark:text-[#89998B] shrink-0">
                    {student.projects} projects
                  </p>
                </div>

                {/* Connect Button */}
                <button
                  onClick={() => toggleConnect(student.name)}
                  className={`w-full mt-5 py-3 rounded-xl font-semibold text-sm transition ${
                    connected.includes(student.name)
                      ? "bg-[#E8F4EC] text-[#397653] dark:bg-[#304532] dark:text-[#B9EF80]"
                      : "bg-[#79B99A] dark:bg-[#B9EF80] text-white dark:text-[#172016] hover:bg-[#609F80] dark:hover:bg-[#CDF9A0]"
                  }`}
                >
                  {connected.includes(student.name)
                    ? "Request Sent ✓"
                    : "+ Connect"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl transition-colors">
            <p className="text-4xl mb-4">🔍</p>

            <p className="text-xl font-semibold">
              No students found
            </p>

            <p className="mt-2 text-gray-400 dark:text-[#89998B]">
              Try searching for another skill or interest.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Students;