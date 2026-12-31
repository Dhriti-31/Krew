
import { useState } from "react";
import { useConnections } from "../context/ConnectionsContext";
import { Link } from "react-router-dom";

const students = [
  {
    name: "Aarav Sharma",
    year: "2nd Year",
    branch: "CSE",
    initials: "AS",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    skills: ["React", "JavaScript", "UI/UX"],
    interests: ["Web Development", "Hackathons", "AI powered apps"],
    projects: 3,
  },
  {
    name: "Ananya Das",
    year: "1st Year",
    branch: "CSE",
    initials: "AD",
    color: "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
    skills: ["Python", "Machine Learning", "C"],
    interests: ["AI & Machine Learning", "Data Science"],
    projects: 2,
  },
  {
    name: "Rohan Mehta",
    year: "2nd Year",
    branch: "CSE",
    initials: "RM",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    skills: ["Java", "Spring Boot", "SQL"],
    interests: ["Backend Development", "Cloud Computing"],
    projects: 4,
  },
  {
    name: "Ishita Roy",
    year: "1st Year",
    branch: "IT",
    initials: "IR",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
    skills: ["Figma", "HTML", "CSS"],
    interests: ["Design & Frontend", "UI/UX Design"],
    projects: 1,
  },
  {
    name: "Kabir Singh",
    year: "2nd Year",
    branch: "CSE",
    initials: "KS",
    color: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    skills: ["Python", "React", "Firebase"],
    interests: ["Full Stack Development", "Startup Ideas"],    projects: 3,
  },
  {
    name: "Meera Patel",
    year: "1st Year",
    branch: "CSE",
    initials: "MP",
    color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
    skills: ["JavaScript", "UI/UX", "Figma"],
    interests: ["Product Design", "Creative Projects"],
    projects: 2,
  },
];

function Students() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Students");
  const {
    sentRequests,
    acceptedConnections,
    receivedRequests,
    sendRequest,
  } = useConnections();
  const filters = [
    "All Students",
    "Frontend",
    "Backend",
    "AI / ML",
    "UI/UX",
  ];

  const filteredStudents = students.filter((student) => {
  const text = `${student.name} ${student.branch} ${student.year} ${student.skills.join(" ")} ${student.interests.join(" ")}`.toLowerCase();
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

  // const toggleConnect = (name) => {
  //   setConnected((previous) =>
  //     previous.includes(name)
  //       ? previous.filter((item) => item !== name)
  //       : [...previous, name]
  //   );
  // };

   return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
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
             to="/connections"
             className="relative flex items-center gap-1 hover:text-[#4D946F] dark:hover:text-[#B9EF80]">
            <span className="text-xl">♧</span>
             Connections
             {receivedRequests.length > 0 && (
            <span className="bg-red-500 text-white text-[10px] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
             {receivedRequests.length}
            </span>
             )}
           </Link>
            <Link to="/profile" className="w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold">
              D
            </Link>
          </div>

          <Link to="/profile" className="md:hidden w-9 h-9 rounded-full bg-[#DDF0E4] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold">
            D
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
            YOUR NEXT TEAMMATE IS HERE
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Find your people.
          </h1>

          <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
            Discover students who share your interests and are ready to build.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-4 sm:p-5 shadow-sm mb-7">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, skills or interests..."
            className="w-full bg-[#F7FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#344136] rounded-xl px-4 py-3 outline-none focus:border-[#8DBFA2] dark:focus:border-[#8DBB79] text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083]"
          />

          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition ${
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

        {/* Student List Heading */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">
            Students you might like
          </h2>

          <span className="text-xs text-gray-400 dark:text-[#89998B]">
            {filteredStudents.length} found
          </span>
        </div>

        {/* Scrollable Student List */}
        <div className="max-h-[650px] overflow-y-auto pr-2 space-y-3 sm:space-y-4">

          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <div
                key={student.name}
                className="bg-white dark:bg-[#1A231C] rounded-2xl border border-gray-100 dark:border-[#2D3A2F] p-4 sm:p-5 hover:border-[#B9DCC5] dark:hover:border-[#536B51] hover:shadow-md transition duration-200"
              >

                {/* Student Header */}
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-sm font-bold ${student.color}`}>
                    {student.initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm sm:text-base">
                      {student.name}
                    </h3>
                    <p className="text-xs text-gray-400 dark:text-[#89998B] mt-0.5">
                      {student.year} · {student.branch} · {student.projects} projects
                    </p>
                  </div>

                  <span className="text-[10px] sm:text-xs bg-[#F0F7F2] dark:bg-[#293B2C] text-[#548A69] dark:text-[#B9EF80] px-2.5 py-1 rounded-full shrink-0">
                    KIIT Student
                  </span>
                </div>

                {/* Skills */}
                <div className="mt-4">
                  <p className="text-[10px] font-semibold text-gray-400 dark:text-[#89998B] uppercase tracking-wider mb-2">
                    Skills
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {student.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] bg-gray-50 dark:bg-[#202A22] border border-gray-100 dark:border-[#344136] text-gray-600 dark:text-[#B8C5B9] px-2.5 py-1 rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interested In */}
                <div className="mt-3">
                  <p className="text-[10px] font-semibold text-gray-400 dark:text-[#89998B] uppercase tracking-wider mb-2">
                    Interested In
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {student.interests.map((interest) => (
                      <span
                        key={interest}
                        className="text-[11px] bg-[#F0F7F2] dark:bg-[#263A29] text-[#548A69] dark:text-[#B9EF80] px-2.5 py-1 rounded-lg"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-[#2D3A2F]">

                  <Link
                  to={`/students/${student.name.toLowerCase().replaceAll(" ", "-")}`}
                    className="flex-1 text-center border border-gray-200 dark:border-[#405044] text-gray-600 dark:text-[#D0DCD0] hover:bg-gray-50 dark:hover:bg-[#263329] rounded-xl py-2.5 text-xs font-semibold transition"
                  >
                    View Profile
                  </Link>

                  {(() => {
  const isSent = sentRequests.some(
    (item) => item.name === student.name
  );

  const isConnected = acceptedConnections.some(
    (item) => item.name === student.name
  );

  return (
    <button
      onClick={() => sendRequest(student)}
      disabled={isSent || isConnected}
      className={`flex-1 rounded-xl py-2.5 text-xs font-semibold transition ${
        isConnected || isSent
          ? "bg-[#E8F4EC] text-[#397653] dark:bg-[#304532] dark:text-[#B9EF80] cursor-default"
          : "bg-[#79B99A] dark:bg-[#B9EF80] text-white dark:text-[#172016] hover:bg-[#609F80]"
      }`}
    >
      {isConnected
        ? "Connected ✓"
        : isSent
        ? "Request Sent ✓"
        : "+ Connect"}
    </button>
  );
})()}

                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl">
              <p className="text-3xl mb-3">🔍</p>
              <p className="font-semibold">No students found</p>
              <p className="mt-2 text-sm text-gray-400 dark:text-[#89998B]">
                Try another name, skill or interest.
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default Students;