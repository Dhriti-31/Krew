
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
//dropdown 

function MultiSelect({ label, options, placeholder }) {
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = options.filter(
    (option) =>
      option.toLowerCase().includes(search.toLowerCase()) &&
      !selected.includes(option)
  );

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <div
        onClick={() => setOpen(!open)}
        className="min-h-12 w-full bg-white border border-gray-200 rounded-xl px-3 py-3 flex flex-wrap items-center gap-2 cursor-pointer focus-within:border-[#8B5CF6]"
      >
        {selected.length > 0 ? (
          selected.map((item) => (
            <span
              key={item}
              onClick={(e) => e.stopPropagation()}
              className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
            >
              {item}
              <button
                type="button"
                onClick={() => toggleOption(item)}
                className="font-bold"
              >
                ×
              </button>
            </span>
          ))
        ) : (
          <span className="text-gray-400 text-sm">{placeholder}</span>
        )}

        <span className="ml-auto text-gray-400">⌄</span>
      </div>

      {open && (
        <div className="absolute z-20 top-full mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl p-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search options..."
            className="w-full bg-gray-50 text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-[#8B5CF6]"
          />

          <div className="max-h-48 overflow-y-auto mt-2">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => toggleOption(option)}
                  className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                >
                  + {option}
                </button>
              ))
            ) : (
              <p className="text-sm text-gray-400 p-3">
                No options found.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearch("");
            }}
            className="text-sm text-purple-600 font-semibold mt-2"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

//signup
// function Signup() {
//   return (
function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex">

      {/* Left branding panel */}
      <div className="hidden lg:flex w-1/2 bg-[#0B0B12] text-white flex-col justify-between p-16">

        <h1 className="text-4xl font-extrabold">
          krew<span className="text-[#8B5CF6]">.</span>
        </h1>

        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Your next big idea needs a team.
          </h2>

          <p className="text-gray-400 text-lg max-w-md leading-relaxed">
            Meet ambitious students, share your skills, and turn ideas into
            something real.
          </p>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Krew. Built for creators.
        </p>
      </div>

      {/* Signup form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">

        <div className="w-full max-w-md py-8">

          <h2 className="text-3xl font-bold text-gray-900">
            Create your account
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Start building something meaningful with Krew.
          </p>

          <form className="space-y-4" onSubmit={handleSignup}>
//full name
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
//kiit email
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                KIIT Email
              </label>
              <input
                type="email"
                placeholder="yourname@kiit.ac.in"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
// personal mail id
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                PERSONAL ID
              </label>
              <input
                type="text"
                placeholder="Enter your personal ID"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
//roll number
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Roll number
              </label>
              <input
                type="text"
                placeholder="Enter your roll number"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
//password
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
// Confirm
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm password
              </label>
              <input
                type="password"
                placeholder="Re-enter your password"
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>
// REPLACEJJJJJJJJJJJJJJJJJJJJJJ

<MultiSelect
  label="Skills"
  placeholder="Choose your skills"
  options={[
    "Java",
    "Python",
    "C",
    "C++",
    "JavaScript",
    "React",
    "Node.js",
    "HTML/CSS",
    "UI/UX Design",
    "Figma",
    "Machine Learning",
    "SQL",
    "Public Speaking",
    "Marketing",
  ]}
/>

<MultiSelect
  label="Interests"
  placeholder="What are you interested in?"
  options={[
    "Web Development",
    "App Development",
    "AI/ML",
    "Data Science",
    "Cybersecurity",
    "Entrepreneurship",
    "Startups",
    "Blockchain",
    "Robotics",
    "Game Development",
    "Research",
    "Social Impact",
  ]}
/>


// create account
            {/* <button
              type="button"
              className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-200 transition"
            >
              Create account
            </button> */}
            <button
  type="submit"
  className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-200 transition"
>
  Create account
</button>

          </form>

          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-[#8B5CF6] font-semibold">
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;