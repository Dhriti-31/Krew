
import { useState } from "react";
import { Link } from "react-router-dom";
import { useConnections } from "../context/ConnectionsContext";

function Connections() {
  const [activeTab, setActiveTab] = useState("Received");

  const {
    receivedRequests,
    sentRequests,
    acceptedConnections,
    acceptRequest,
    declineRequest,
    cancelRequest,
    removeConnection,
  } = useConnections();

  const tabs = [
    { name: "Received", count: receivedRequests.length },
    { name: "Sent", count: sentRequests.length },
    { name: "My Connections", count: acceptedConnections.length },
  ];

  const getProfileLink = (student) =>
    `/students/${student.name.toLowerCase().replaceAll(" ", "-")}`;

  const currentList =
    activeTab === "Received"
      ? receivedRequests
      : activeTab === "Sent"
      ? sentRequests
      : acceptedConnections;

  return (
    <div className="min-h-screen bg-[#F8FAF8] dark:bg-[#101510] text-gray-900 dark:text-[#EDF4EA]">

      {/* Navbar */}
      <nav className="bg-white dark:bg-[#171E18] border-b border-gray-100 dark:border-[#29352B] px-5 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold">
            krew<span className="text-[#79B99A] dark:text-[#B9EF80]">.</span>
          </Link>

          <Link
            to="/students"
            className="text-sm font-semibold text-[#60976B] dark:text-[#B9EF80]"
          >
            Find Collaborators →
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-5 py-10">

        <p className="text-xs font-bold tracking-widest text-[#65A982] dark:text-[#B9EF80]">
          YOUR NETWORK
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mt-3 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Connections Hub
            </h1>
            <p className="text-sm text-gray-500 dark:text-[#A1ADA3] mt-2">
              Manage your collaboration requests and connections.
            </p>
          </div>

          <Link
            to="/students"
            className="text-sm font-semibold text-[#60976B] dark:text-[#B9EF80]"
          >
            + Find People
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8">
          {[
            { label: "Received", value: receivedRequests.length },
            { label: "Sent", value: sentRequests.length },
            { label: "Connected", value: acceptedConnections.length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-4 sm:p-5"
            >
              <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-[#A1ADA3] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-gray-200 dark:border-[#344136] mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`whitespace-nowrap px-4 py-3 text-sm font-semibold border-b-2 transition ${
                activeTab === tab.name
                  ? "border-[#79B99A] text-[#397653] dark:text-[#B9EF80] dark:border-[#B9EF80]"
                  : "border-transparent text-gray-400 hover:text-gray-700 dark:hover:text-white"
              }`}
            >
              {tab.name}
              <span className="ml-2 text-xs bg-gray-100 dark:bg-[#293B2C] px-2 py-1 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Student cards */}
        <div className="space-y-4">

          {currentList.length > 0 ? (
            currentList.map((student) => (
              <div
                key={student.id}
                className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#DFF0E5] dark:bg-[#304532] text-[#397653] dark:text-[#B9EF80] flex items-center justify-center font-bold">
                  {student.initials ||
                    student.name.split(" ").map((word) => word[0]).join("")}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold">{student.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {student.year} · {student.branch}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {(student.skills || []).slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F0F7F2] dark:bg-[#293B2C] text-[#548A69] dark:text-[#B9EF80]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <Link
                    to={getProfileLink(student)}
                    className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#405044] text-xs font-semibold hover:bg-gray-50 dark:hover:bg-[#263329]"
                  >
                    View Profile
                  </Link>

                  {activeTab === "Received" && (
                    <>
                      <button
                        onClick={() => acceptRequest(student.id)}
                        className="px-4 py-2.5 rounded-xl bg-[#79B99A] dark:bg-[#B9EF80] text-white dark:text-[#172016] text-xs font-semibold"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => declineRequest(student.id)}
                        className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-[#29342B] text-gray-600 dark:text-gray-300 text-xs font-semibold"
                      >
                        Decline
                      </button>
                    </>
                  )}

                  {activeTab === "Sent" && (
                    <button
                      onClick={() => cancelRequest(student.id)}
                      className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-[#29342B] text-gray-600 dark:text-gray-300 text-xs font-semibold"
                    >
                      Cancel Request
                    </button>
                  )}

                  {activeTab === "My Connections" && (
                    <button
                      onClick={() => removeConnection(student.id)}
                      className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-[#29342B] text-gray-600 dark:text-gray-300 text-xs font-semibold"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-[#1A231C] border border-gray-100 dark:border-[#2D3A2F] rounded-2xl py-16 px-5 text-center">
              <div className="text-4xl mb-4">♧</div>
              <h3 className="font-bold text-lg">
                {activeTab === "Received"
                  ? "No incoming requests"
                  : activeTab === "Sent"
                  ? "No pending requests"
                  : "Your network starts here"}
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                {activeTab === "Received"
                  ? "New collaboration requests will appear here."
                  : activeTab === "Sent"
                  ? "Requests you send will appear here."
                  : "Connect with students and build your network."}
              </p>

              <Link
                to="/students"
                className="inline-block mt-5 bg-[#79B99A] dark:bg-[#B9EF80] text-white dark:text-[#172016] px-5 py-3 rounded-xl text-sm font-semibold"
              >
                Find Collaborators →
              </Link>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default Connections;
