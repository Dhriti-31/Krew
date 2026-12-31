
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const CURRENT_USER = "Dhriti Vashist";

const sampleMembers = [
  { name: "Aarav Sharma", role: "Member" },
  { name: "Ananya Das", role: "Member" },
  { name: "Rohan Mehta", role: "Member" },
];

function CommunityWorkspace() {
  const { communityId } = useParams();

  const [community, setCommunity] = useState(null);
  const [activeGroup, setActiveGroup] = useState("");
  const [message, setMessage] = useState("");
  const [workspace, setWorkspace] = useState(null);
  const [showMembers, setShowMembers] = useState(false);
  const [newGroup, setNewGroup] = useState("");
  const [showNewGroup, setShowNewGroup] = useState(false);

  useEffect(() => {
    const communities = JSON.parse(
      localStorage.getItem("krew-communities") || "[]"
    );
    const found = communities.find((item) => item.id === communityId);

    setCommunity(found || null);

    if (!found) return;

    const savedWorkspaces = JSON.parse(
      localStorage.getItem("krew-community-workspaces") || "{}"
    );

    let currentWorkspace = savedWorkspaces[communityId];

    if (!currentWorkspace) {
      currentWorkspace = {
        groups: found.groups.map((name, index) => ({
          id: `group-${index}`,
          name,
          messages: [],
        })),
        moderators: [],
      };

      savedWorkspaces[communityId] = currentWorkspace;
      localStorage.setItem(
        "krew-community-workspaces",
        JSON.stringify(savedWorkspaces)
      );
    }

    setWorkspace(currentWorkspace);
    setActiveGroup(currentWorkspace.groups[0]?.id || "");
  }, [communityId]);

  useEffect(() => {
    if (!workspace || !communityId) return;

    const saved = JSON.parse(
      localStorage.getItem("krew-community-workspaces") || "{}"
    );

    saved[communityId] = workspace;

    localStorage.setItem(
      "krew-community-workspaces",
      JSON.stringify(saved)
    );
  }, [workspace, communityId]);

  if (!community || !workspace) {
    return (
      <div className="min-h-screen bg-[#F7FAF7] dark:bg-[#101510] flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold dark:text-white">
            Community not found
          </h2>
          <Link to="/communities" className="text-[#548A69] mt-4 inline-block">
            ← Back to Communities
          </Link>
        </div>
      </div>
    );
  }

  const isCreator = community.createdBy === CURRENT_USER;
  const isModerator = workspace.moderators.includes(CURRENT_USER);
  const canManage = isCreator || isModerator;

  const currentGroup = workspace.groups.find(
    (group) => group.id === activeGroup
  );

  const isAnnouncement = currentGroup?.name === "Announcements";
  const canSend = !isAnnouncement || canManage;

  const updateWorkspace = (callback) => {
    setWorkspace((previous) => callback(previous));
  };

  const sendMessage = (event) => {
    event.preventDefault();

    if (!message.trim() || !currentGroup || !canSend) return;

    const newMessage = {
      id: Date.now(),
      sender: CURRENT_USER,
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    updateWorkspace((previous) => ({
      ...previous,
      groups: previous.groups.map((group) =>
        group.id === activeGroup
          ? { ...group, messages: [...group.messages, newMessage] }
          : group
      ),
    }));

    setMessage("");
  };

  const createGroup = (event) => {
    event.preventDefault();

    const cleanName = newGroup.trim();

    if (!cleanName) return;

    if (
      workspace.groups.some(
        (group) => group.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      alert("A group with this name already exists.");
      return;
    }

    const group = {
      id: `group-${Date.now()}`,
      name: cleanName,
      messages: [],
    };

    updateWorkspace((previous) => ({
      ...previous,
      groups: [...previous.groups, group],
    }));

    setActiveGroup(group.id);
    setNewGroup("");
    setShowNewGroup(false);
  };

  const appointModerator = (name) => {
    if (!isCreator || name === CURRENT_USER) return;

    updateWorkspace((previous) => ({
      ...previous,
      moderators: previous.moderators.includes(name)
        ? previous.moderators.filter((person) => person !== name)
        : [...previous.moderators, name],
    }));
  };

  const members = [
    { name: community.createdBy, role: "Admin" },
    ...(workspace.moderators || []).map((name) => ({
      name,
      role: "Moderator",
    })),
    { name: CURRENT_USER, role: isCreator ? "Admin" : isModerator ? "Moderator" : "Member" },
    ...sampleMembers,
  ].filter(
    (person, index, array) =>
      array.findIndex((item) => item.name === person.name) === index
  );

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#17251C] dark:bg-[#101510] dark:text-[#EDF4EA]">
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#171E18]/95 backdrop-blur border-b border-[#E7EDE7] dark:border-[#29352B]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <Link to="/dashboard" className="text-3xl font-bold">
            krew<span className="text-[#69A878] dark:text-[#B9EF80]">.</span>
          </Link>
          <Link
            to="/communities"
            className="text-sm font-semibold text-[#63836A] dark:text-[#B9EF80]"
          >
            ← Communities
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-8">
        <section className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl p-5 sm:p-7 mb-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#EDF5ED] dark:bg-[#293B2C] flex items-center justify-center text-4xl">
              {community.icon}
            </div>

            <div className="flex-1 min-w-[180px]">
              <p className="text-xs text-[#75A77B] font-bold uppercase tracking-wider">
                {community.category} Community
              </p>
              <h1 className="text-2xl font-bold mt-1">{community.name}</h1>
              <p className="text-sm text-[#89958A] mt-1">
                {community.description}
              </p>
            </div>

            <button
              onClick={() => setShowMembers(!showMembers)}
              className="px-4 py-2.5 rounded-xl bg-[#EDF5ED] dark:bg-[#293B2C] text-[#477F60] dark:text-[#B9EF80] text-sm font-semibold"
            >
              ♧ Members
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
          <aside className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl p-4 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">Community Groups</h2>
              {canManage && (
                <button
                  onClick={() => setShowNewGroup(!showNewGroup)}
                  className="text-[#548A69] dark:text-[#B9EF80] text-xl"
                  title="Create group"
                >
                  +
                </button>
              )}
            </div>

            {showNewGroup && (
              <form onSubmit={createGroup} className="mb-4 space-y-2">
                <input
                  value={newGroup}
                  onChange={(event) => setNewGroup(event.target.value)}
                  placeholder="Group name"
                  className="w-full rounded-xl border border-[#E1EAE1] dark:border-[#354438] bg-white dark:bg-[#202A22] px-3 py-2 text-sm outline-none dark:text-white"
                />
                <button className="w-full rounded-lg bg-[#477F60] text-white py-2 text-xs font-semibold">
                  Create Group
                </button>
              </form>
            )}

            <div className="space-y-1">
              {workspace.groups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => setActiveGroup(group.id)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition ${
                    activeGroup === group.id
                      ? "bg-[#EAF3E9] dark:bg-[#304632] text-[#477F60] dark:text-[#B9EF80] font-semibold"
                      : "hover:bg-[#F4F7F3] dark:hover:bg-[#253127] text-[#6F7E71] dark:text-[#B8C8B8]"
                  }`}
                >
                  <span>{group.name === "Announcements" ? "📢" : "💬"}</span>
                  <span className="truncate">{group.name}</span>
                </button>
              ))}
            </div>

            {canManage && (
              <p className="text-[11px] text-[#89958A] mt-4 leading-5">
                You can create groups and manage community discussions.
              </p>
            )}
          </aside>

          <section className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl overflow-hidden flex flex-col min-h-[570px]">
            <div className="px-5 py-4 border-b border-[#EDF1ED] dark:border-[#2D3A2F] flex items-center justify-between">
              <div>
                <h2 className="font-bold">
                  {currentGroup?.name}
                </h2>
                <p className="text-xs text-[#89958A] mt-1">
                  {isAnnouncement
                    ? "Official community updates"
                    : "Chat with your community"}
                </p>
              </div>
              {isAnnouncement && (
                <span className="text-xs bg-[#EFF6EF] dark:bg-[#293B2C] text-[#598260] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
                  📢 Announcements
                </span>
              )}
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto bg-[#FAFCF9] dark:bg-[#141B15]">
              {currentGroup?.messages.length === 0 ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-3">
                    {isAnnouncement ? "📢" : "💬"}
                  </div>
                  <h3 className="font-semibold">No messages yet</h3>
                  <p className="text-xs text-[#89958A] mt-2">
                    Start the conversation in {currentGroup?.name}.
                  </p>
                </div>
              ) : (
                currentGroup?.messages.map((item) => {
                  const ownMessage = item.sender === CURRENT_USER;

                  return (
                    <div
                      key={item.id}
                      className={`flex ${ownMessage ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-3 ${
                          ownMessage
                            ? "bg-[#477F60] text-white rounded-br-md"
                            : "bg-white dark:bg-[#263329] border border-[#E5ECE5] dark:border-[#354438] rounded-bl-md"
                        }`}
                      >
                        <p className={`text-[11px] font-semibold mb-1 ${
                          ownMessage ? "text-green-100" : "text-[#64916C] dark:text-[#B9EF80]"
                        }`}>
                          {item.sender}
                        </p>
                        <p className="text-sm leading-6 break-words">{item.text}</p>
                        <p className={`text-[10px] text-right mt-2 ${
                          ownMessage ? "text-green-100" : "text-[#89958A]"
                        }`}>
                          {item.time}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-t border-[#EDF1ED] dark:border-[#2D3A2F] p-4">
              {canSend ? (
                <form onSubmit={sendMessage} className="flex gap-2">
                  <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={`Message ${currentGroup?.name}...`}
                    className="flex-1 min-w-0 rounded-xl border border-[#E1EAE1] dark:border-[#354438] bg-[#FAFCF9] dark:bg-[#202A22] px-4 py-3 text-sm outline-none focus:border-[#75A77B] dark:text-white"
                  />
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className="px-5 rounded-xl bg-[#477F60] dark:bg-[#B9EF80] text-white dark:text-[#172016] text-sm font-semibold disabled:opacity-40"
                  >
                    Send
                  </button>
                </form>
              ) : (
                <div className="rounded-xl bg-[#F0F6EF] dark:bg-[#253127] p-4 text-center text-xs text-[#63836A] dark:text-[#B9EF80]">
                  🔒 Only community admins and moderators can post announcements.
                </div>
              )}
            </div>
          </section>
        </div>

        {showMembers && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="w-full max-w-md max-h-[80vh] overflow-y-auto bg-white dark:bg-[#1A231C] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl font-bold">Community Members</h2>
                  <p className="text-xs text-[#89958A] mt-1">
                    People in {community.name}
                  </p>
                </div>
                <button
                  onClick={() => setShowMembers(false)}
                  className="text-2xl text-[#89958A]"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3">
                {members.map((person) => (
                  <div
                    key={person.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F7FAF7] dark:bg-[#253127]"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#DDEEDC] dark:bg-[#344B37] flex items-center justify-center font-bold text-[#477F60] dark:text-[#B9EF80]">
                      {person.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{person.name}</p>
                      <p className="text-xs text-[#89958A]">{person.role}</p>
                    </div>

                    {isCreator && person.role !== "Admin" && person.name !== CURRENT_USER && (
                      <button
                        onClick={() => appointModerator(person.name)}
                        className="text-[11px] font-semibold text-[#548A69] dark:text-[#B9EF80]"
                      >
                        {workspace.moderators.includes(person.name)
                          ? "Remove mod"
                          : "Make mod"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default CommunityWorkspace;
