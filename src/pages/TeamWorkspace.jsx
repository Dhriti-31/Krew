
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const teams = [
  {
    slug: "campus-lost-&-found",
    name: "Campus Lost & Found",
    category: "Web Development",
    members: ["D", "A", "R", "S"],
    role: "Team Lead",
  },
  {
    slug: "smart-campus",
    name: "Smart Campus",
    category: "AI / Machine Learning",
    members: ["M", "K", "D"],
    role: "Team Member",
  },
  {
    slug: "studysync",
    name: "StudySync",
    category: "Productivity",
    members: ["P", "D", "A", "N", "R"],
    role: "Team Member",
  },
];

function TeamWorkspace() {
  const { teamId } = useParams();

  const team = teams.find((item) => item.slug === teamId);

  const [activeTab, setActiveTab] = useState("Discussion");
  const [message, setMessage] = useState("");

  const storageKey = `krew-chat-${teamId}`;

  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      return [];
    }
  });

  // Load messages whenever the selected team changes
  useEffect(() => {
    try {
      const savedMessages = JSON.parse(
        localStorage.getItem(storageKey)
      ) || [];

      setMessages(savedMessages);
    } catch {
      setMessages([]);
    }
  }, [storageKey]);

  // Send a message
  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: "You",
      initials: "D",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((previous) => {
      const updated = [...previous, newMessage];

      localStorage.setItem(
        storageKey,
        JSON.stringify(updated)
      );

      return updated;
    });

    setMessage("");
  };

  if (!team) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold">Team not found</h1>

        <Link
          to="/teams"
          className="mt-4 text-[#548A69] dark:text-[#B9EF80]"
        >
          Back to My Teams
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA] transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-6 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link
            to="/dashboard"
            className="text-2xl font-bold"
          >
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <Link
            to="/teams"
            className="text-sm font-semibold text-gray-500 dark:text-[#B8C5B9] hover:text-[#548A69] dark:hover:text-[#B9EF80]"
          >
            ← My Teams
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8">

        {/* Team Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider text-[#65A982] dark:text-[#B9EF80] mb-3">
            TEAM WORKSPACE
          </p>

          <h1 className="text-3xl font-bold">
            {team.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <span className="text-xs bg-[#EAF5ED] dark:bg-[#263B29] text-[#548A69] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
              {team.category}
            </span>

            <span className="text-xs text-gray-400">
              {team.members.length} members
            </span>

            <span className="text-xs text-gray-400">
              {team.role}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-200 dark:border-[#29352B] mb-6">
          {["Discussion", "Members"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "text-[#548A69] dark:text-[#B9EF80] border-b-2 border-[#79B99A]"
                  : "text-gray-400 hover:text-gray-700 dark:hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Discussion */}
        {activeTab === "Discussion" && (
          <div className="bg-white dark:bg-[#171E18] border border-gray-100 dark:border-[#29352B] rounded-2xl overflow-hidden">

            {/* Discussion Header */}
            <div className="p-5 border-b border-gray-100 dark:border-[#29352B]">
              <h2 className="font-bold">
                Team Discussion
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Share updates, ideas and questions with your team.
              </p>
            </div>

            {/* Messages */}
            <div className="h-[430px] overflow-y-auto p-5 space-y-5">

              {messages.length > 0 ? (
                messages.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#DDF0E4] dark:bg-[#304A33] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold text-sm">
                      {item.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">
                          {item.sender}
                        </span>

                        <span className="text-[10px] text-gray-400">
                          {item.time}
                        </span>
                      </div>

                      <div className="inline-block mt-2 max-w-full bg-[#F3F7F3] dark:bg-[#222D24] rounded-xl rounded-tl-sm px-4 py-3 text-sm leading-6 break-words">
                        {item.text}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-3">
                    💬
                  </div>

                  <p className="font-semibold">
                    Start the conversation
                  </p>

                  <p className="text-sm text-gray-400 mt-2">
                    Share your first update with the team.
                  </p>
                </div>
              )}

            </div>

            {/* Message Input */}
            <form
              onSubmit={sendMessage}
              className="p-4 border-t border-gray-100 dark:border-[#29352B] flex items-center gap-3"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message your team..."
                className="flex-1 min-w-0 bg-[#F7FAF7] dark:bg-[#101810] border border-gray-100 dark:border-[#344136] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8DBFA2] dark:focus:border-[#8DBB79] text-gray-800 dark:text-[#EDF4EA]"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                className="w-11 h-11 shrink-0 rounded-xl bg-[#B9EF80] text-[#172016] flex items-center justify-center hover:bg-[#A5DF6C] disabled:opacity-40 transition"
              >
                ➤
              </button>
            </form>

          </div>
        )}

        {/* Members */}
        {activeTab === "Members" && (
          <div className="bg-white dark:bg-[#171E18] border border-gray-100 dark:border-[#29352B] rounded-2xl p-5">

            <h2 className="font-bold mb-5">
              Team Members
            </h2>

            <div className="space-y-4">
              {team.members.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <div className="w-11 h-11 rounded-full bg-[#DDF0E4] dark:bg-[#304A33] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold">
                    {member}
                  </div>

                  <div>
                    <p className="font-semibold text-sm">
                      {member === "D"
                        ? "You"
                        : `Team Member ${index}`}
                    </p>

                    <p className="text-xs text-gray-400">
                      {index === 0 && team.role === "Team Lead"
                        ? "Team Lead"
                        : "Team Member"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </main>
    </div>
  );
}

export default TeamWorkspace;