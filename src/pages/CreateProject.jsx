
import { useState } from "react";
import { Link } from "react-router-dom";

function CreateProject() {
  const [form, setForm] = useState({
    title: "",
    tagline: "",
    category: "Web Development",
    difficulty: "Beginner",
    problem: "",
    solution: "",
    skills: [],
    teamSize: "4",
    description: "",
  });

  const [published, setPublished] = useState(false);

  const skillOptions = [
    "React", "JavaScript", "HTML", "CSS", "Python",
    "Java", "C", "Node.js", "UI/UX", "Figma",
    "Machine Learning", "Firebase", "SQL",
  ];

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const toggleSkill = (skill) => {
    setForm((previous) => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter((item) => item !== skill)
        : [...previous.skills, skill],
    }));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    setPublished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputStyle =
    "w-full bg-white dark:bg-[#101810] border border-gray-200 dark:border-[#344136] rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] dark:focus:border-[#B9EF80] text-gray-800 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] transition";

  const labelStyle =
    "block text-sm font-semibold mb-2 text-gray-800 dark:text-[#EDF4EA]";

  const sectionStyle =
    "bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 sm:p-7 transition-colors";

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/dashboard" className="text-2xl font-bold">
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-sm text-gray-500 dark:text-[#A1ADA3] hover:text-[#548A69] dark:hover:text-[#B9EF80] transition"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {published ? (
          /* Published Success Screen */
          <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-3xl p-7 sm:p-12 text-center shadow-sm transition-colors">

            <div className="w-20 h-20 rounded-full bg-[#E3F2E8] dark:bg-[#304532] text-[#4D946F] dark:text-[#B9EF80] text-4xl flex items-center justify-center mx-auto">
              ✓
            </div>

            <h1 className="text-3xl font-bold mt-6">
              Project Published!
            </h1>

            <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
              Your project has been created successfully in this demo.
            </p>

            <div className="bg-[#F6FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 mt-8 text-left">
              <p className="text-xs text-gray-400 dark:text-[#89998B] uppercase tracking-wider">
                Your project
              </p>

              <h2 className="text-xl font-bold mt-2">
                {form.title}
              </h2>

              <p className="text-sm text-gray-500 dark:text-[#A1ADA3] mt-1">
                {form.tagline}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs bg-[#DFF0E5] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] px-3 py-1.5 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/explore"
              className="inline-block mt-8 bg-[#79B99A] dark:bg-[#B9EF80] hover:bg-[#609F80] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-7 py-3 rounded-xl font-semibold transition"
            >
              Explore Ideas →
            </Link>
          </div>
        ) : (
          <>
            {/* Page Heading */}
            <div className="mb-10">
              <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
                TURN YOUR IDEA INTO REALITY
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Create a Project
              </h1>

              <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
                Share your idea, find your people and start building together.
              </p>
            </div>

            <form onSubmit={handlePublish} className="space-y-6">

              {/* 01. Project Basics */}
              <section className={sectionStyle}>
                <div className="mb-6">
                  <h2 className="text-xl font-bold">
                    01. Project Basics
                  </h2>

                  <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1">
                    Give your project a name and identity.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className={labelStyle}>
                      Project Title *
                    </label>

                    <input
                      required
                      maxLength={60}
                      value={form.title}
                      onChange={(e) => updateField("title", e.target.value)}
                      placeholder="e.g. Campus Lost & Found"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      One-line Tagline *
                    </label>

                    <input
                      required
                      maxLength={120}
                      value={form.tagline}
                      onChange={(e) => updateField("tagline", e.target.value)}
                      placeholder="Describe your idea in one sentence..."
                      className={inputStyle}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelStyle}>
                        Category *
                      </label>

                      <select
                        value={form.category}
                        onChange={(e) => updateField("category", e.target.value)}
                        className={`${inputStyle} dark:[color-scheme:dark]`}
                      >
                        <option>Web Development</option>
                        <option>AI / ML</option>
                        <option>Mobile App</option>
                        <option>IoT</option>
                        <option>Productivity</option>
                        <option>Social Impact</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelStyle}>
                        Difficulty *
                      </label>

                      <select
                        value={form.difficulty}
                        onChange={(e) => updateField("difficulty", e.target.value)}
                        className={`${inputStyle} dark:[color-scheme:dark]`}
                      >
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              {/* 02. Problem and Solution */}
              <section className={sectionStyle}>
                <h2 className="text-xl font-bold">
                  02. The Problem & Solution
                </h2>

                <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
                  Explain what you want to solve and how.
                </p>

                <div className="space-y-5">
                  <div>
                    <label className={labelStyle}>
                      Problem Statement *
                    </label>

                    <textarea
                      required
                      rows={4}
                      value={form.problem}
                      onChange={(e) => updateField("problem", e.target.value)}
                      placeholder="What problem are you trying to solve? Who faces this problem?"
                      className={`${inputStyle} resize-none`}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Proposed Solution *
                    </label>

                    <textarea
                      required
                      rows={4}
                      value={form.solution}
                      onChange={(e) => updateField("solution", e.target.value)}
                      placeholder="How will your project solve this problem?"
                      className={`${inputStyle} resize-none`}
                    />
                  </div>
                </div>
              </section>

              {/* 03. Build Your Team */}
              <section className={sectionStyle}>
                <h2 className="text-xl font-bold">
                  03. Build Your Team
                </h2>

                <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
                  Tell potential teammates what you need.
                </p>

                <label className={labelStyle}>
                  Required Skills *
                </label>

                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-4 py-2 rounded-xl border text-sm transition ${
                        form.skills.includes(skill)
                          ? "bg-[#DFF0E5] border-[#79B99A] text-[#397653] dark:bg-[#304532] dark:border-[#6D965F] dark:text-[#B9EF80] font-semibold"
                          : "bg-white dark:bg-[#202A22] border-gray-200 dark:border-[#344136] text-gray-500 dark:text-[#A1ADA3] hover:border-[#79B99A] dark:hover:border-[#8DBB79]"
                      }`}
                    >
                      {form.skills.includes(skill) ? "✓ " : "+ "}
                      {skill}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-gray-400 dark:text-[#89998B] mt-3">
                  Select the skills needed to build this project.
                </p>

                <div className="mt-7">
                  <label className={labelStyle}>
                    Maximum Team Size
                  </label>

                  <select
                    value={form.teamSize}
                    onChange={(e) => updateField("teamSize", e.target.value)}
                    className={`${inputStyle} dark:[color-scheme:dark]`}
                  >
                    <option value="2">2 members</option>
                    <option value="3">3 members</option>
                    <option value="4">4 members</option>
                    <option value="5">5 members</option>
                    <option value="6">6 members</option>
                    <option value="8">8 members</option>
                  </select>
                </div>
              </section>

              {/* 04. Additional Details */}
              <section className={sectionStyle}>
                <h2 className="text-xl font-bold">
                  04. Additional Details
                </h2>

                <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
                  Help people understand the project better.
                </p>

                <label className={labelStyle}>
                  Project Description *
                </label>

                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Describe the features, goals and what you hope to achieve..."
                  className={`${inputStyle} resize-none`}
                />
              </section>

              {/* Publish Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                <Link
                  to="/dashboard"
                  className="text-sm text-gray-500 dark:text-[#A1ADA3] hover:text-gray-800 dark:hover:text-[#B9EF80] transition"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={form.skills.length === 0}
                  className="bg-[#79B99A] dark:bg-[#B9EF80] hover:bg-[#609F80] dark:hover:bg-[#CDF9A0] disabled:opacity-40 disabled:cursor-not-allowed text-white dark:text-[#172016] px-8 py-4 rounded-xl font-semibold shadow-lg shadow-green-900/10 dark:shadow-black/20 transition"
                >
                  Publish Project →
                </button>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  );
}

export default CreateProject;