
import { useState } from "react";
import { Link } from "react-router-dom";

function SubmitProject() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    title: "",
    tagline: "",
    category: "",
    description: "",
    problem: "",
    solution: "",
    tech: "",
    github: "",
    live: "",
    contributors: "",
    achievements: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingProjects = JSON.parse(
      localStorage.getItem("krewShowcaseProjects") || "[]"
    );

    const newProject = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      category: form.category,
      status: "Completed",
      tech: form.tech.split(",").map((item) => item.trim()).filter(Boolean),
      team: form.contributors
        ? form.contributors.split(",").map((name) => name.trim()[0]?.toUpperCase()).filter(Boolean)
        : ["D"],
      author: "You",
      icon: "🚀",
      color: "from-emerald-100 to-green-50",
    };

    localStorage.setItem(
      "krewShowcaseProjects",
      JSON.stringify([newProject, ...existingProjects])
    );

    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  const inputStyle =
    "w-full bg-[#F8FAF8] dark:bg-[#101810] border border-gray-200 dark:border-[#344136] rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] dark:focus:border-[#B9EF80] text-gray-900 dark:text-[#EDF4EA] placeholder:text-gray-400 dark:placeholder:text-[#829083] transition";

  const labelStyle =
    "block text-sm font-semibold mb-2 text-gray-800 dark:text-[#EDF4EA]";

  const sectionStyle =
    "bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 sm:p-7 transition-colors";

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] flex items-center justify-center p-6 transition-colors duration-300">
        <div className="bg-white dark:bg-[#1A231C] max-w-lg w-full rounded-3xl p-7 sm:p-10 text-center border border-gray-100 dark:border-[#2D3A2F] shadow-sm transition-colors">

          <div className="w-20 h-20 bg-[#E2F2E8] dark:bg-[#304532] rounded-full flex items-center justify-center text-4xl mx-auto">
            🎉
          </div>

          <h1 className="text-3xl font-bold mt-6 text-gray-900 dark:text-[#EDF4EA]">
            Project Submitted!
          </h1>

          <p className="text-gray-500 dark:text-[#A1ADA3] mt-3 leading-7">
            Your work is ready to be showcased. Keep building amazing things!
          </p>

          <Link
            to="/showcase"
            className="inline-block mt-8 bg-[#477F60] dark:bg-[#B9EF80] hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-7 py-3 rounded-xl font-semibold transition"
          >
            Go to Showcase →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 transition-colors">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold">
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <Link
            to="/showcase"
            className="text-sm text-gray-500 dark:text-[#A1ADA3] hover:text-[#477F60] dark:hover:text-[#B9EF80] transition"
          >
            Back to Showcase
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#65A982] dark:text-[#B9EF80] mb-3">
            CELEBRATE WHAT YOU HAVE BUILT
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Submit your project.
          </h1>

          <p className="text-gray-500 dark:text-[#A1ADA3] mt-3">
            Give your work the spotlight it deserves. Share your creation with the Krew community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* 01. Project Overview */}
          <section className={sectionStyle}>
            <h2 className="text-xl font-bold">
              01. Project Overview
            </h2>

            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
              Tell everyone what you have created.
            </p>

            <div className="space-y-5">
              <div>
                <label className={labelStyle}>Project Name *</label>

                <input
                  required
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. MindMate AI"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Tagline *</label>

                <input
                  required
                  name="tagline"
                  value={form.tagline}
                  onChange={handleChange}
                  placeholder="One line that describes your project"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Category *</label>

                <select
                  required
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={`${inputStyle} dark:[color-scheme:dark]`}
                >
                  <option value="">Select category</option>
                  <option>Web Development</option>
                  <option>AI / ML</option>
                  <option>Mobile App</option>
                  <option>Productivity</option>
                  <option>Social Impact</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* 02. About the Project */}
          <section className={sectionStyle}>
            <h2 className="text-xl font-bold">
              02. About the Project
            </h2>

            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
              Explain the idea behind your creation.
            </p>

            <div className="space-y-5">
              {[
                ["description", "Project Description *", "Describe what your project does and how it works."],
                ["problem", "Problem It Solves *", "What problem were you trying to solve?"],
                ["solution", "Your Solution *", "How does your project solve this problem?"],
                ["achievements", "Key Achievements", "What did you accomplish while building it?"],
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label className={labelStyle}>{label}</label>

                  <textarea
                    required={name !== "achievements"}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    rows="4"
                    placeholder={placeholder}
                    className={`${inputStyle} resize-none`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 03. Tech Stack and Links */}
          <section className={sectionStyle}>
            <h2 className="text-xl font-bold">
              03. Tech Stack & Links
            </h2>

            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
              Let others explore your actual work.
            </p>

            <div className="space-y-5">
              <div>
                <label className={labelStyle}>Technologies Used *</label>

                <input
                  required
                  name="tech"
                  value={form.tech}
                  onChange={handleChange}
                  placeholder="React, Python, Firebase, etc."
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>GitHub Repository Link</label>

                <input
                  name="github"
                  value={form.github}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Live Demo Link</label>

                <input
                  name="live"
                  value={form.live}
                  onChange={handleChange}
                  placeholder="https://yourproject.com"
                  className={inputStyle}
                />
              </div>
            </div>
          </section>

          {/* 04. Team and Contributors */}
          <section className={sectionStyle}>
            <h2 className="text-xl font-bold">
              04. Team & Contributors
            </h2>

            <p className="text-sm text-gray-400 dark:text-[#89998B] mt-1 mb-6">
              Give credit to everyone who made it happen.
            </p>

            <label className={labelStyle}>
              Team Members
            </label>

            <input
              name="contributors"
              value={form.contributors}
              onChange={handleChange}
              placeholder="Enter names separated by commas"
              className={inputStyle}
            />
          </section>

          {/* Submit Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link
              to="/showcase"
              className="text-sm text-gray-500 dark:text-[#A1ADA3] hover:text-[#477F60] dark:hover:text-[#B9EF80] transition"
            >
              ← Cancel
            </Link>

            <button
              type="submit"
              className="w-full sm:w-auto bg-[#477F60] dark:bg-[#B9EF80] hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] text-white dark:text-[#172016] px-9 py-4 rounded-xl font-semibold transition"
            >
              Submit to Showcase →
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default SubmitProject;