
import { useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [editing, setEditing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [profile, setProfile] = useState({
    name: "Dhriti Vashist",
    branch: "Computer Science & Engineering",
    year: "1st Year",
    bio: "Curious mind, creative thinker and aspiring builder. I love turning ideas into meaningful products and collaborating with people who think big.",
    skills: ["HTML", "CSS", "JavaScript", "React", "C"],
    interests: ["Web Development", "AI & ML", "Startups", "Product Building"],
    github: "github.com/dhriti",
    linkedin: "linkedin.com/in/dhriti",
  });

  const updateField = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    setEditing(false);
  };

  const navLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Explore Ideas", path: "/explore" },
    { name: "Collaborators", path: "/students" },
    { name: "My Teams", path: "/teams" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/dashboard" className="text-2xl font-bold shrink-0">
            krew<span className="text-[#79B99A]">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-gray-500">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-[#4D946F] whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}

            <span className="text-[#4D946F] whitespace-nowrap">My Profile</span>

            <div className="w-9 h-9 rounded-full bg-[#DDF0E4] text-[#397653] flex items-center justify-center font-bold shrink-0">
              D
            </div>
          </div>

          {/* Mobile Navigation Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-gray-700 p-2"
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-100 flex flex-col gap-4 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-gray-500 hover:text-[#4D946F]"
              >
                {link.name}
              </Link>
            ))}

            <span className="text-[#4D946F]">My Profile</span>
          </div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12">
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-7 sm:mb-8">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-[#65A982] mb-2 sm:mb-3">
              YOUR KREW IDENTITY
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold">My Profile</h1>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Let people know who you are and what you love building.
            </p>
          </div>

          <button
            onClick={() => editing ? handleSave() : setEditing(true)}
            className="w-full sm:w-auto bg-[#79B99A] hover:bg-[#609F80] text-white px-6 py-3 rounded-xl text-sm font-semibold transition shrink-0"
          >
            {editing ? "Save Changes ✓" : "✎ Edit Profile"}
          </button>
        </div>

        {/* Profile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">

          {/* Left Profile Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7 lg:col-span-1 min-w-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-[#DDF0E4] text-[#397653] flex items-center justify-center text-4xl font-bold">
              D
            </div>

            {editing ? (
              <input
                value={profile.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="mt-5 w-full min-w-0 text-xl font-bold border border-gray-200 rounded-lg p-2 outline-none focus:border-[#79B99A]"
              />
            ) : (
              <h2 className="text-xl sm:text-2xl font-bold mt-5 break-words">
                {profile.name}
              </h2>
            )}

            <p className="text-sm text-gray-400 mt-2">KIIT University</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="bg-[#F0F7F2] text-[#548A69] text-xs px-3 py-2 rounded-full">
                Verified Student
              </span>
              <span className="bg-gray-50 text-gray-500 text-xs px-3 py-2 rounded-full">
                Member
              </span>
            </div>

            <div className="border-t border-gray-100 mt-7 pt-6 space-y-5">
              <div>
                <p className="text-xs text-gray-400 mb-1">BRANCH</p>
                {editing ? (
                  <input
                    value={profile.branch}
                    onChange={(e) => updateField("branch", e.target.value)}
                    className="w-full min-w-0 border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-[#79B99A]"
                  />
                ) : (
                  <p className="text-sm font-medium break-words">{profile.branch}</p>
                )}
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">YEAR</p>
                {editing ? (
                  <select
                    value={profile.year}
                    onChange={(e) => updateField("year", e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                ) : (
                  <p className="text-sm font-medium">{profile.year}</p>
                )}
              </div>
            </div>

            <div className="border-t border-gray-100 mt-7 pt-6">
              <p className="text-xs text-gray-400 mb-3">SOCIAL LINKS</p>

              <div className="space-y-3">
                {["github", "linkedin"].map((field) => (
                  <div key={field} className="min-w-0">
                    <p className="text-xs text-gray-400 capitalize mb-1">{field}</p>
                    {editing ? (
                      <input
                        value={profile[field]}
                        onChange={(e) => updateField(field, e.target.value)}
                        className="w-full min-w-0 border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-[#79B99A]"
                      />
                    ) : (
                      <p className="text-sm text-[#548A69] break-all">
                        {profile[field]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-2 space-y-5 sm:space-y-6 min-w-0">

            {/* About Me */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7">
              <h3 className="text-lg font-bold mb-4">About Me</h3>
              {editing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  rows={4}
                  className="w-full min-w-0 border border-gray-200 rounded-xl p-4 text-sm outline-none focus:border-[#79B99A] resize-y"
                />
              ) : (
                <p className="text-gray-500 text-sm leading-7">{profile.bio}</p>
              )}
            </div>

            {/* Skills */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7">
              <h3 className="text-lg font-bold mb-5">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#EAF5ED] text-[#548A69] px-3 sm:px-4 py-2 rounded-xl text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              {editing && (
                <p className="text-xs text-gray-400 mt-4">
                  Skill editing will be available in a later update.
                </p>
              )}
            </div>

            {/* Interests */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-7">
              <h3 className="text-lg font-bold mb-5">Interests</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="border border-gray-200 text-gray-600 px-3 sm:px-4 py-2 rounded-xl text-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6">
                <p className="text-3xl font-bold">03</p>
                <p className="text-sm text-gray-400 mt-2">Projects Created</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6">
                <p className="text-3xl font-bold">03</p>
                <p className="text-sm text-gray-400 mt-2">Teams Joined</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6">
                <p className="text-3xl font-bold">08</p>
                <p className="text-sm text-gray-400 mt-2">Collaborations</p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
