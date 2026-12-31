import { useConnections } from "../context/ConnectionsContext";
import { Link, useParams } from "react-router-dom";

const students = [
  {
    name: "Aarav Sharma",
    year: "2nd Year",
    branch: "CSE",
    photo: "https://i.pravatar.cc/400?img=12",
    bio: "Frontend developer who enjoys building clean, interactive web experiences. Always excited to collaborate and turn ideas into working products.",
    skills: ["React", "JavaScript", "UI/UX", "Tailwind CSS"],
    interests: ["Web Development", "App Development", "Open Source"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Campus Lost & Found",
        description: "A platform that helps students report and recover lost belongings around campus.",
        tech: ["React", "CSS", "JavaScript"],
        role: "Frontend Developer",
        link: "",
      },
      {
        name: "TaskFlow",
        description: "A productivity dashboard for managing daily tasks and tracking progress.",
        tech: ["React", "Tailwind CSS"],
        role: "Developer",
        link: "",
      },
    ],
  },
  {
    name: "Ananya Das",
    year: "1st Year",
    branch: "CSE",
    photo: "https://i.pravatar.cc/400?img=47",
    bio: "Curious learner exploring artificial intelligence and machine learning. I love experimenting with Python and solving real-world problems.",
    skills: ["Python", "Machine Learning", "C", "Data Analysis"],
    interests: ["AI & Machine Learning", "Data Science"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Smart Study Assistant",
        description: "An idea for an AI-powered assistant that helps students organize their study material.",
        tech: ["Python", "Machine Learning"],
        role: "Developer",
        link: "",
      },
    ],
  },
  {
    name: "Rohan Mehta",
    year: "2nd Year",
    branch: "CSE",
    photo: "https://i.pravatar.cc/400?img=11",
    bio: "Backend developer interested in scalable applications, APIs and database architecture.",
    skills: ["Java", "Spring Boot", "SQL", "REST APIs"],
    interests: ["Backend Development", "Cloud Computing"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Event Management API",
        description: "A backend system for managing campus events and registrations.",
        tech: ["Java", "Spring Boot", "SQL"],
        role: "Backend Developer",
        link: "",
      },
    ],
  },
  {
    name: "Ishita Roy",
    year: "1st Year",
    branch: "IT",
    photo: "https://i.pravatar.cc/400?img=44",
    bio: "Creative designer who enjoys turning ideas into simple and beautiful user experiences.",
    skills: ["Figma", "HTML", "CSS", "Prototyping"],
    interests: ["UI/UX Design", "Frontend Development"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Campus Connect UI",
        description: "A student-focused interface concept for discovering campus activities.",
        tech: ["Figma", "UI/UX"],
        role: "UI/UX Designer",
        link: "",
      },
    ],
  },
  {
    name: "Kabir Singh",
    year: "2nd Year",
    branch: "CSE",
    photo: "https://i.pravatar.cc/400?img=13",
    bio: "Full-stack developer who enjoys building useful products and experimenting with new technologies.",
    skills: ["Python", "React", "Firebase", "JavaScript"],
    interests: ["Full Stack Development", "AI", "App Development"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Study Buddy",
        description: "A platform concept to help students find study partners and share resources.",
        tech: ["React", "Firebase"],
        role: "Full Stack Developer",
        link: "",
      },
    ],
  },
  {
    name: "Meera Patel",
    year: "1st Year",
    branch: "CSE",
    photo: "https://i.pravatar.cc/400?img=45",
    bio: "Product design enthusiast interested in creating intuitive digital experiences and solving user problems.",
    skills: ["JavaScript", "UI/UX", "Figma", "HTML"],
    interests: ["Product Design", "Frontend Development"],
    github: "",
    linkedin: "",
    projects: [
      {
        name: "Habit Tracker",
        description: "A simple concept for helping users build and track positive daily habits.",
        tech: ["JavaScript", "HTML", "CSS"],
        role: "Designer & Developer",
        link: "",
      },
    ],
  },
];

function StudentProfile() {
  const { studentId } = useParams();
  const {
    sentRequests,
    acceptedConnections,
    sendRequest,
   } = useConnections();

  const student = students.find(
    (item) =>
      item.name.toLowerCase().replaceAll(" ", "-") === studentId
  );

  const isSent = student && sentRequests.some(
     (item) => item.name === student.name
  );

  const isConnected = student && acceptedConnections.some(
     (item) => item.name === student.name
  );

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F9F4] dark:bg-[#111A14]">
        <div className="text-center">
          <h1 className="text-2xl font-bold dark:text-white">
            Student not found
          </h1>
          <Link to="/students" className="text-green-700 mt-4 inline-block">
            ← Back to collaborators
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9F4] dark:bg-[#111A14] text-gray-800 dark:text-[#E8F0E7] px-5 py-8 md:px-12">
      <div className="max-w-5xl mx-auto">

        <Link
          to="/students"
          className="text-sm font-semibold text-gray-500 hover:text-green-700 dark:hover:text-[#B9EF80]"
        >
          ← Back to Find Collaborators
        </Link>

        {/* Profile header */}
        <div className="mt-7 bg-white dark:bg-[#1B281E] rounded-3xl p-7 md:p-10 border border-gray-100 dark:border-[#344638] shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

            <img
              src={student.photo}
              alt={student.name}
              className="w-32 h-32 rounded-3xl object-cover"
            />

            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs font-bold tracking-widest uppercase text-green-700 dark:text-[#B9EF80]">
                Krew Student
              </p>

              <h1 className="text-3xl font-bold mt-2">
                {student.name}
              </h1>

              <p className="text-gray-500 dark:text-gray-400 mt-2">
                {student.year} · {student.branch}
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                {student.bio}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-5">
                <button
                 onClick={() => sendRequest(student)}
                 disabled={isSent || isConnected}
                 className={`px-6 py-3 rounded-xl text-sm font-semibold transition ${
                 isConnected || isSent ? "bg-gray-100 text-gray-600 dark:bg-[#344638] dark:text-white cursor-default" : "bg-[#B9EF80] text-[#172016] hover:bg-[#A6DE6A]"
                 }`}
                >
                {isConnected
                 ? "✓ Connected" : isSent ? "✓ Request Sent": "+ Connect"}
</button>

                {student.github && (
                  <a
                    href={student.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl border border-gray-200 dark:border-[#405044] text-sm font-semibold"
                  >
                    GitHub ↗
                  </a>
                )}

                {student.linkedin && (
                  <a
                    href={student.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl border border-gray-200 dark:border-[#405044] text-sm font-semibold"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 mt-9 pt-7 border-t border-gray-100 dark:border-[#344638]">
            <div>
              <p className="text-2xl font-bold">{student.projects.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Featured Projects
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">{student.skills.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Skills
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <section className="mt-7 bg-white dark:bg-[#1B281E] rounded-3xl p-7 border border-gray-100 dark:border-[#344638]">
          <h2 className="text-xl font-bold mb-5">Skills & Expertise</h2>
          <div className="flex flex-wrap gap-3">
            {student.skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-xl bg-[#EDF6E7] dark:bg-[#293B2B] text-green-800 dark:text-[#B9EF80] text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section className="mt-7 bg-white dark:bg-[#1B281E] rounded-3xl p-7 border border-gray-100 dark:border-[#344638]">
          <h2 className="text-xl font-bold mb-5">Interested In</h2>
          <div className="flex flex-wrap gap-3">
            {student.interests.map((interest) => (
              <span
                key={interest}
                className="px-4 py-2 rounded-xl border border-gray-200 dark:border-[#405044] text-sm"
              >
                ✦ {interest}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-7 mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">Featured Projects</h2>
            <span className="text-sm text-gray-500">
              {student.projects.length} projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {student.projects.map((project, index) => (
              <div
                key={project.name}
                className="bg-white dark:bg-[#1B281E] rounded-3xl p-6 border border-gray-100 dark:border-[#344638] hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-semibold text-green-700 dark:text-[#B9EF80] bg-[#EDF6E7] dark:bg-[#293B2B] px-3 py-1.5 rounded-lg">
                    PROJECT 0{index + 1}
                  </span>
                  <span className="text-xs text-gray-400">
                    {project.role}
                  </span>
                </div>

                <h3 className="text-lg font-bold">{project.name}</h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 leading-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-[#293B2B] text-gray-600 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-6 text-sm font-semibold text-green-700 dark:text-[#B9EF80]"
                  >
                    View Project ↗
                  </a>
                ) : (
                  <p className="mt-6 text-xs text-gray-400">
                    Project link not added yet
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default StudentProfile;