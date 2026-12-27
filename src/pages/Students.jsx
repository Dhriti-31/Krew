
import { useState } from "react";
import { Link } from "react-router-dom";

const students = [
  {
    name: "Aarav Sharma",
    year: "2nd Year",
    branch: "CSE",
    initials: "AS",
    color: "bg-blue-100 text-blue-700",
    skills: ["React", "JavaScript", "UI/UX"],
    interests: "Web Development",
    projects: 3,
  },
  {
    name: "Ananya Das",
    year: "1st Year",
    branch: "CSE",
    initials: "AD",
    color: "bg-pink-100 text-pink-700",
    skills: ["Python", "Machine Learning", "C"],
    interests: "AI & Machine Learning",
    projects: 2,
  },
  {
    name: "Rohan Mehta",
    year: "2nd Year",
    branch: "CSE",
    initials: "RM",
    color: "bg-orange-100 text-orange-700",
    skills: ["Java", "Spring Boot", "SQL"],
    interests: "Backend Development",
    projects: 4,
  },
  {
    name: "Ishita Roy",
    year: "1st Year",
    branch: "IT",
    initials: "IR",
    color: "bg-purple-100 text-purple-700",
    skills: ["Figma", "HTML", "CSS"],
    interests: "Design & Frontend",
    projects: 1,
  },
  {
    name: "Kabir Singh",
    year: "2nd Year",
    branch: "CSE",
    initials: "KS",
    color: "bg-green-100 text-green-700",
    skills: ["Python", "React", "Firebase"],
    interests: "Full Stack Development",
    projects: 3,
  },
  {
    name: "Meera Patel",
    year: "1st Year",
    branch: "CSE",
    initials: "MP",
    color: "bg-yellow-100 text-yellow-700",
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
    <div className="min-h-screen bg-[#F8FAF8] text-gray-900">
      <nav className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between">
        <Link to="/dashboard" className="text-2xl font-bold tracking-tight">
          krew<span className="text-[#79B99A]">.</span>
        </Link>

        <div className="flex items-center gap-7 text-sm font-medium text-gray-500">
          <Link to="/dashboard" className="hover:text-[#4D946F]">Dashboard</Link>
          <Link to="/explore" className="hover:text-[#4D946F]">Explore Ideas</Link>
          <span className="text-[#4D946F]">Find Collaborators</span>
          <Link to="/teams" className="hover:text-[#4D946F]">My Teams</Link>
          <div className="w-9 h-9 rounded-full bg-[#DDF0E4] text-[#397653] flex items-center justify-center font-bold">
            D
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-9">
          <p className="text-sm font-semibold text-[#65A982] mb-3">
            YOUR NEXT TEAMMATE IS HERE
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            Find your people.
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Discover talented students and build something extraordinary together.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, skills or interests..."
            className="w-full bg-[#F7FAF7] border border-gray-100 rounded-xl px-5 py-4 outline-none focus:border-[#8DBFA2] text-gray-800"
          />

          <div className="flex flex-wrap gap-3 mt-5">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  filter === item
                    ? "bg-[#DFF0E5] text-[#397653]"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Students you might like</h2>
          <span className="text-sm text-gray-400">
            {filteredStudents.length} students found
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => (
            <div
              key={student.name}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:shadow-green-900/5 hover:-translate-y-1 transition duration-300"
            >
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold ${student.color}`}>
                  {student.initials}
                </div>

                <span className="text-xs bg-[#F0F7F2] text-[#548A69] px-3 py-1.5 rounded-full">
                  KIIT Student
                </span>
              </div>

              <h3 className="text-lg font-bold mt-5">{student.name}</h3>
              <p className="text-sm text-gray-400 mt-1">
                {student.year} · {student.branch}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {student.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-gray-50 border border-gray-100 text-gray-600 px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">Interested in</p>
                  <p className="text-sm font-medium mt-1">{student.interests}</p>
                </div>

                <p className="text-xs text-gray-400">
                  {student.projects} projects
                </p>
              </div>

              <button
                onClick={() => toggleConnect(student.name)}
                className={`w-full mt-5 py-3 rounded-xl font-semibold text-sm transition ${
                  connected.includes(student.name)
                    ? "bg-[#E8F4EC] text-[#397653]"
                    : "bg-[#79B99A] text-white hover:bg-[#609F80]"
                }`}
              >
                {connected.includes(student.name) ? "Request Sent ✓" : "+ Connect"}
              </button>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-xl font-semibold">No students found</p>
            <p className="mt-2">Try searching for another skill or interest.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Students;
