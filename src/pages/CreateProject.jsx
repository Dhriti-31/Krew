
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

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-gray-900">
      <nav className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between">
        <Link to="/dashboard" className="text-2xl font-bold">
          krew<span className="text-[#79B99A]">.</span>
        </Link>
        <Link to="/dashboard" className="text-sm text-gray-500 hover:text-[#548A69]">
          ← Back to Dashboard
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {published ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 rounded-full bg-[#E3F2E8] text-[#4D946F] text-4xl flex items-center justify-center mx-auto">
              ✓
            </div>
            <h1 className="text-3xl font-bold mt-6">Project Published!</h1>
            <p className="text-gray-500 mt-3">
              Your project has been created successfully in this demo.
            </p>
            <div className="bg-[#F6FAF7] rounded-2xl p-5 mt-8 text-left">
              <p className="text-xs text-gray-400 uppercase tracking-wider">Your project</p>
              <h2 className="text-xl font-bold mt-2">{form.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{form.tagline}</p>
            </div>
            <Link
              to="/explore"
              className="inline-block mt-8 bg-[#79B99A] text-white px-7 py-3 rounded-xl font-semibold"
            >
              Explore Ideas →
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <p className="text-sm font-semibold text-[#65A982] mb-3">
                TURN YOUR IDEA INTO REALITY
              </p>
              <h1 className="text-4xl font-bold tracking-tight">Create a Project</h1>
              <p className="text-gray-500 mt-3">
                Share your idea, find your people and start building together.
              </p>
            </div>

            <form onSubmit={handlePublish} className="space-y-6">
              <section className="bg-white border border-gray-100 rounded-2xl p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-bold">01. Project Basics</h2>
                  <p className="text-sm text-gray-400 mt-1">Give your project a name and identity.</p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Project Title *</label>
                    <input
                      required
                      maxLength={60}
                      value={form.title}
                      onChange={(e) => updateField("title", e.target.value)}
                      placeholder="e.g. Campus Lost & Found"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">One-line Tagline *</label>
                    <input
                      required
                      maxLength={120}
                      value={form.tagline}
                      onChange={(e) => updateField("tagline", e.target.value)}
                      placeholder="Describe your idea in one sentence..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] text-gray-800"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Category *</label>
                      <select
                        value={form.category}
                        onChange={(e) => updateField("category", e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#79B99A]"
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
                      <label className="block text-sm font-semibold mb-2">Difficulty *</label>
                      <select
                        value={form.difficulty}
                        onChange={(e) => updateField("difficulty", e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#79B99A]"
                      >
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white border border-gray-100 rounded-2xl p-7">
                <h2 className="text-xl font-bold">02. The Problem & Solution</h2>
                <p className="text-sm text-gray-400 mt-1 mb-6">
                  Explain what you want to solve and how.
                </p>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Problem Statement *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.problem}
                      onChange={(e) => updateField("problem", e.target.value)}
                      placeholder="What problem are you trying to solve? Who faces this problem?"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Proposed Solution *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.solution}
                      onChange={(e) => updateField("solution", e.target.value)}
                      placeholder="How will your project solve this problem?"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] resize-none"
                    />
                  </div>
                </div>
              </section>

              <section className="bg-white border border-gray-100 rounded-2xl p-7">
                <h2 className="text-xl font-bold">03. Build Your Team</h2>
                <p className="text-sm text-gray-400 mt-1 mb-6">
                  Tell potential teammates what you need.
                </p>

                <label className="block text-sm font-semibold mb-3">Required Skills *</label>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-4 py-2 rounded-xl border text-sm transition ${
                        form.skills.includes(skill)
                          ? "bg-[#DFF0E5] border-[#79B99A] text-[#397653] font-semibold"
                          : "bg-white border-gray-200 text-gray-500 hover:border-[#79B99A]"
                      }`}
                    >
                      {form.skills.includes(skill) ? "✓ " : "+ "}
                      {skill}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  Select the skills needed to build this project.
                </p>

                <div className="mt-7">
                  <label className="block text-sm font-semibold mb-2">Maximum Team Size</label>
                  <select
                    value={form.teamSize}
                    onChange={(e) => updateField("teamSize", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#79B99A]"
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

              <section className="bg-white border border-gray-100 rounded-2xl p-7">
                <h2 className="text-xl font-bold">04. Additional Details</h2>
                <p className="text-sm text-gray-400 mt-1 mb-6">
                  Help people understand the project better.
                </p>

                <label className="block text-sm font-semibold mb-2">Project Description *</label>
                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Describe the features, goals and what you hope to achieve..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#79B99A] resize-none"
                />
              </section>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-800">
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={form.skills.length === 0}
                  className="bg-[#79B99A] hover:bg-[#609F80] disabled:opacity-40 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-green-900/10 transition"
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
