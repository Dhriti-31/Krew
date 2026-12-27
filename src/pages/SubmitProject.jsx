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

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//     window.scrollTo(0, 0);
//   };
//  replacing upper one to actually sumbit the project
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
      ? form.contributors.split(",").map((name) => name.trim()[0].toUpperCase())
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

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8FAF8] flex items-center justify-center p-6">
        <div className="bg-white max-w-lg w-full rounded-3xl p-10 text-center border border-gray-100 shadow-sm">
          <div className="w-20 h-20 bg-[#E2F2E8] rounded-full flex items-center justify-center text-4xl mx-auto">
            🎉
          </div>
          <h1 className="text-3xl font-bold mt-6">Project Submitted!</h1>
          <p className="text-gray-500 mt-3 leading-7">
            Your work is ready to be showcased. Keep building amazing things!
          </p>
          <Link
            to="/showcase"
            className="inline-block mt-8 bg-[#477F60] hover:bg-[#35694D] text-white px-7 py-3 rounded-xl font-semibold"
          >
            Go to Showcase →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-gray-900">
      <nav className="bg-white border-b border-gray-100 px-8 py-5 flex justify-between items-center">
        <Link to="/dashboard" className="text-2xl font-bold">
          krew<span className="text-[#79B99A]">.</span>
        </Link>
        <Link
          to="/showcase"
          className="text-sm text-gray-500 hover:text-[#477F60]"
        >
          Back to Showcase
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#65A982] mb-3">
            CELEBRATE WHAT YOU HAVE BUILT
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Submit your project.
          </h1>
          <p className="text-gray-500 mt-3">
            Give your work the spotlight it deserves. Share your creation with the Krew community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <section className="bg-white border border-gray-100 rounded-2xl p-7">
            <h2 className="text-xl font-bold">01. Project Overview</h2>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              Tell everyone what you have created.
            </p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Project Name *</label>
                <input required name="title" value={form.title} onChange={handleChange} placeholder="e.g. MindMate AI" className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Tagline *</label>
                <input required name="tagline" value={form.tagline} onChange={handleChange} placeholder="One line that describes your project" className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Category *</label>
                <select required name="category" value={form.category} onChange={handleChange} className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-700">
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

          <section className="bg-white border border-gray-100 rounded-2xl p-7">
            <h2 className="text-xl font-bold">02. About the Project</h2>
            <p className="text-sm text-gray-400 mt-1 mb-6">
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
                  <label className="block text-sm font-semibold mb-2">{label}</label>
                  <textarea required={name !== "achievements"} name={name} value={form[name]} onChange={handleChange} rows="4" placeholder={placeholder} className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900 resize-none" />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-gray-100 rounded-2xl p-7">
            <h2 className="text-xl font-bold">03. Tech Stack & Links</h2>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              Let others explore your actual work.
            </p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Technologies Used *</label>
                <input required name="tech" value={form.tech} onChange={handleChange} placeholder="React, Python, Firebase, etc." className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">GitHub Repository Link</label>
                <input name="github" value={form.github} onChange={handleChange} placeholder="https://github.com/..." className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Live Demo Link</label>
                <input name="live" value={form.live} onChange={handleChange} placeholder="https://yourproject.com" className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
              </div>
            </div>
          </section>

          <section className="bg-white border border-gray-100 rounded-2xl p-7">
            <h2 className="text-xl font-bold">04. Team & Contributors</h2>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              Give credit to everyone who made it happen.
            </p>

            <label className="block text-sm font-semibold mb-2">
              Team Members
            </label>
            <input name="contributors" value={form.contributors} onChange={handleChange} placeholder="Enter names separated by commas" className="w-full bg-[#F8FAF8] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-900" />
          </section>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link to="/showcase" className="text-sm text-gray-500 hover:text-[#477F60]">
              ← Cancel
            </Link>
            <button type="submit" className="w-full sm:w-auto bg-[#477F60] hover:bg-[#35694D] text-white px-9 py-4 rounded-xl font-semibold transition">
              Submit to Showcase →
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default SubmitProject;
