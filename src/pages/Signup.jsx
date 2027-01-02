import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function MultiSelect({ label, options, placeholder, selected, setSelected }) {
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
      <label className="block text-sm font-semibold text-[#344536] dark:text-[#DCE8DC] mb-2">
        {label}
      </label>

      <div
        onClick={() => setOpen(!open)}
        className="min-h-12 w-full bg-[#FBFCFA] dark:bg-[#101810] border border-[#E1E8DE] dark:border-[#344136] rounded-xl px-3 py-3 flex flex-wrap items-center gap-2 cursor-pointer hover:border-[#A9C9A7] dark:hover:border-[#B9EF80] transition"
      >
        {selected.length > 0 ? (
          selected.map((item) => (
            <span
              key={item}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#EAF3E8] dark:bg-[#263B29] text-[#477A55] dark:text-[#B9EF80] px-3 py-1 rounded-full text-sm flex items-center gap-2"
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
          <span className="text-[#A0AAA0] dark:text-[#829083] text-sm">
            {placeholder}
          </span>
        )}

        <span className="ml-auto text-[#829082] dark:text-[#A1ADA3]">
          ⌄
        </span>
      </div>

      {open && (
        <div className="absolute z-20 top-full mt-2 w-full bg-white dark:bg-[#1A231C] border border-[#E1E8DE] dark:border-[#344136] rounded-xl shadow-xl p-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search options..."
            className="w-full bg-[#F8FAF7] dark:bg-[#101810] text-[#202820] dark:text-[#EDF4EA] border border-[#E1E8DE] dark:border-[#344136] rounded-lg px-3 py-2 outline-none"
          />

          <div className="max-h-48 overflow-y-auto mt-2">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => toggleOption(option)}
                  className="w-full text-left px-3 py-2 rounded-lg text-[#344536] dark:text-[#DCE8DC] hover:bg-[#EDF4EB] dark:hover:bg-[#293A2C] transition"
                >
                  + {option}
                </button>
              ))
            ) : (
              <p className="text-sm text-[#9AA59A] p-3">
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
            className="text-sm text-[#477A55] dark:text-[#B9EF80] font-semibold mt-2"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const data = await api.post("/auth/signup", {
        name,
        email,
        password,
        collegeId,
        rollNumber,
        skills,
        interests,
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-[#FBFCFA] dark:bg-[#101810] text-[#202820] dark:text-[#EDF4EA] placeholder:text-[#A0AAA0] dark:placeholder:text-[#829083] border border-[#E1E8DE] dark:border-[#344136] rounded-xl px-4 py-3 outline-none focus:border-[#82AD83] dark:focus:border-[#B9EF80] focus:ring-2 focus:ring-[#E5F0E5] dark:focus:ring-[#344C34] transition";

  const labelStyle =
    "block text-sm font-semibold text-[#344536] dark:text-[#DCE8DC] mb-2";

  return (
    <div className="min-h-screen bg-[#F8FAF7] dark:bg-[#101510] text-[#202820] dark:text-[#EDF4EA] transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold tracking-tight">
          krew<span className="text-[#6B9B70] dark:text-[#B9EF80]">.</span>
        </Link>

        <Link
          to="/login"
          className="text-sm font-semibold text-[#477A55] dark:text-[#B9EF80] hover:text-[#365F41] dark:hover:text-white transition"
        >
          Already a member? Sign in →
        </Link>
      </nav>

      <div className="px-6 py-10 md:py-14">
        <div className="w-full max-w-2xl mx-auto">
          <div className="text-center mb-9">
            <div className="w-14 h-14 bg-[#E5F0E5] dark:bg-[#263B29] rounded-2xl flex items-center justify-center text-2xl text-[#477A55] dark:text-[#B9EF80] mx-auto mb-5">
              ✦
            </div>

            <h2 className="text-3xl font-bold">
              Create your account
            </h2>

            <p className="text-[#718071] dark:text-[#A1ADA3] mt-3">
              Start building something meaningful with Krew.
            </p>
          </div>

          <div className="bg-white dark:bg-[#1A231C] border border-[#E3EAE0] dark:border-[#2D3A2F] rounded-3xl p-6 sm:p-9 shadow-sm transition-colors">
            <form className="space-y-5" onSubmit={handleSignup}>
              <div>
                <label className={labelStyle}>Full name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>KIIT Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@kiit.ac.in"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>PERSONAL ID</label>
                <input
                  type="text"
                  required
                  value={collegeId}
                  onChange={(e) => setCollegeId(e.target.value)}
                  placeholder="Enter your personal ID"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Roll number</label>
                <input
                  type="text"
                  required
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="Enter your roll number"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>Confirm password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className={inputStyle}
                />
              </div>

              <MultiSelect
                label="Skills"
                placeholder="Choose your skills"
                selected={skills}
                setSelected={setSkills}
                options={[
                  "Java", "Python", "C", "C++", "JavaScript",
                  "React", "Node.js", "HTML/CSS", "UI/UX Design",
                  "Figma", "Machine Learning", "SQL",
                  "Public Speaking", "Marketing",
                ]}
              />

              <MultiSelect
                label="Interests"
                placeholder="What are you interested in?"
                selected={interests}
                setSelected={setInterests}
                options={[
                  "Web Development", "App Development", "AI/ML",
                  "Data Science", "Cybersecurity", "Entrepreneurship",
                  "Startups", "Blockchain", "Robotics",
                  "Game Development", "Research", "Social Impact",
                ]}
              />

              {error && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#477A55] dark:bg-[#B9EF80] hover:bg-[#365F41] dark:hover:bg-[#A5DF6C] disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-[#172016] font-semibold py-4 rounded-xl shadow-sm transition mt-3"
              >
                {loading ? "Creating account..." : "Create account →"}
              </button>
            </form>

            <p className="text-center text-sm text-[#718071] dark:text-[#A1ADA3] mt-7">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#477A55] dark:text-[#B9EF80] font-semibold"
              >
                Sign in
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-[#9AA59A] dark:text-[#829083] mt-8">
            Made for the KIIT student community.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
