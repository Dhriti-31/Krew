
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CURRENT_USER = "Dhriti Vashist";

const defaultCommunities = [
  {
    id: "ai-technology",
    name: "AI & Technology",
    category: "Technology",
    description: "Explore artificial intelligence, machine learning and emerging technologies.",
    icon: "🤖",
    groups: ["Announcements", "General Discussion", "AI/ML Learners", "Resources & Opportunities"],
    members: 128,
    createdBy: "Krew",
  },
  {
    id: "web-development",
    name: "Web Development",
    category: "Technology",
    description: "A space for frontend, backend and full-stack developers to learn together.",
    icon: "💻",
    groups: ["Announcements", "General Discussion", "React Developers", "Backend Development"],
    members: 96,
    createdBy: "Krew",
  },
  {
    id: "startup-founders",
    name: "Startup & Entrepreneurship",
    category: "Business",
    description: "Share startup ideas, discuss business and connect with future founders.",
    icon: "🚀",
    groups: ["Announcements", "General Discussion", "Startup Ideas", "Opportunities"],
    members: 74,
    createdBy: "Krew",
  },
  {
    id: "design-community",
    name: "UI/UX & Design",
    category: "Creative",
    description: "Discuss product design, creativity, user experience and inspiration.",
    icon: "🎨",
    groups: ["Announcements", "General Discussion", "Design Showcase", "Figma Help"],
    members: 62,
    createdBy: "Krew",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    category: "Technology",
    description: "Learn about digital security, networking and ethical hacking.",
    icon: "🔐",
    groups: ["Announcements", "General Discussion", "Learning Resources"],
    members: 51,
    createdBy: "Krew",
  },
  {
    id: "robotics-iot",
    name: "Robotics & IoT",
    category: "Engineering",
    description: "Connect with students interested in robotics, electronics and automation.",
    icon: "⚙️",
    groups: ["Announcements", "General Discussion", "Projects & Builds"],
    members: 43,
    createdBy: "Krew",
  },
];

const categories = [
  "All",
  "Technology",
  "Business",
  "Creative",
  "Engineering",
  "Other",
];

function Communities() {
  const [communities, setCommunities] = useState(() => {
    try {
      const saved = localStorage.getItem("krew-communities");
      return saved ? JSON.parse(saved) : defaultCommunities;
    } catch {
      return defaultCommunities;
    }
  });

  const [joinedIds, setJoinedIds] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("krew-joined-communities")
      ) || [];
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState("explore");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCreate, setShowCreate] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "Technology",
    description: "",
    icon: "🌱",
  });

  useEffect(() => {
    localStorage.setItem(
      "krew-communities",
      JSON.stringify(communities)
    );
  }, [communities]);

  useEffect(() => {
    localStorage.setItem(
      "krew-joined-communities",
      JSON.stringify(joinedIds)
    );
  }, [joinedIds]);

  const joinedCommunities = communities.filter((community) =>
    joinedIds.includes(community.id)
  );

  const visibleCommunities = (
    activeTab === "my" ? joinedCommunities : communities
  ).filter((community) => {
    const matchesSearch =
      community.name.toLowerCase().includes(search.toLowerCase()) ||
      community.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || community.category === category;

    return matchesSearch && matchesCategory;
  });

  const joinCommunity = (id) => {
    setJoinedIds((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const leaveCommunity = (id) => {
    setJoinedIds((previous) =>
      previous.filter((item) => item !== id)
    );
  };

  const createCommunity = (event) => {
    event.preventDefault();

    const cleanName = form.name.trim();
    const cleanDescription = form.description.trim();

    if (!cleanName || !cleanDescription) return;

    const duplicate = communities.some(
      (community) =>
        community.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (duplicate) {
      alert("A community with this name already exists.");
      return;
    }

    const id = `community-${Date.now()}`;

    const newCommunity = {
      id,
      name: cleanName,
      category: form.category,
      description: cleanDescription,
      icon: form.icon,
      groups: ["Announcements"],
      members: 1,
      createdBy: CURRENT_USER,
    };

    setCommunities((previous) => [
      newCommunity,
      ...previous,
    ]);

    setJoinedIds((previous) => [
      ...new Set([...previous, id]),
    ]);

    // Initialize the community workspace.
    const savedWorkspaces = JSON.parse(
      localStorage.getItem("krew-community-workspaces") || "{}"
    );

    savedWorkspaces[id] = {
      groups: [
        {
          id: "group-0",
          name: "Announcements",
          messages: [],
        },
      ],
      moderators: [],
    };

    localStorage.setItem(
      "krew-community-workspaces",
      JSON.stringify(savedWorkspaces)
    );

    setForm({
      name: "",
      category: "Technology",
      description: "",
      icon: "🌱",
    });

    setShowCreate(false);
    setActiveTab("my");
    setSearch("");
    setCategory("All");
  };

  const inputStyle =
    "w-full rounded-xl border border-[#E1EAE1] dark:border-[#354438] bg-white dark:bg-[#202A22] px-4 py-3 text-sm outline-none focus:border-[#75A77B] dark:text-white";

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#17251C] dark:bg-[#101510] dark:text-[#EDF4EA] transition-colors">

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#171E18]/95 backdrop-blur border-b border-[#E7EDE7] dark:border-[#29352B]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <Link to="/dashboard" className="text-3xl font-bold">
            krew<span className="text-[#69A878] dark:text-[#B9EF80]">.</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-sm font-semibold text-[#63836A] dark:text-[#B9EF80] hover:underline"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">

        {/* Page heading */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#75A77B] dark:text-[#B9EF80]">
              FIND YOUR PEOPLE
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold mt-3">
              Krew Communities
            </h1>

            <p className="text-sm text-[#89958A] dark:text-[#A1ADA3] mt-3 max-w-xl leading-6">
              Find people who share your interests. Join communities,
              exchange ideas and grow together.
            </p>
          </div>

          <button
            onClick={() => setShowCreate(true)}
            className="bg-[#477F60] dark:bg-[#B9EF80] text-white dark:text-[#172016] px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] transition"
          >
            + Create Community
          </button>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {[
            {
              label: "Public Communities",
              value: communities.length,
              icon: "🌐",
            },
            {
              label: "My Communities",
              value: joinedCommunities.length,
              icon: "♧",
            },
            {
              label: "Available Groups",
              value: communities.reduce(
                (total, community) =>
                  total + community.groups.length,
                0
              ),
              icon: "💬",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl p-4 sm:p-5"
            >
              <span className="text-xl">{stat.icon}</span>
              <p className="text-2xl font-bold mt-3">
                {stat.value}
              </p>
              <p className="text-xs text-[#89958A] dark:text-[#A1ADA3] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Tabs and search */}
        <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
          <div className="flex gap-2 p-1 bg-[#EAF1E9] dark:bg-[#1B271D] rounded-xl">
            <button
              onClick={() => setActiveTab("explore")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
                activeTab === "explore"
                  ? "bg-white dark:bg-[#344B37] text-[#477F60] dark:text-[#B9EF80] shadow-sm"
                  : "text-[#819083]"
              }`}
            >
              Explore
            </button>

            <button
              onClick={() => setActiveTab("my")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
                activeTab === "my"
                  ? "bg-white dark:bg-[#344B37] text-[#477F60] dark:text-[#B9EF80] shadow-sm"
                  : "text-[#819083]"
              }`}
            >
              My Communities ({joinedCommunities.length})
            </button>
          </div>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search communities..."
            className="w-full sm:w-64 rounded-xl border border-[#E1EAE1] dark:border-[#354438] bg-white dark:bg-[#202A22] px-4 py-3 text-sm outline-none focus:border-[#75A77B] dark:text-white"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition ${
                category === item
                  ? "bg-[#477F60] dark:bg-[#B9EF80] text-white dark:text-[#172016]"
                  : "bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] text-[#778278] dark:text-[#B4C0B4]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Community cards */}
        {visibleCommunities.length === 0 ? (
          <div className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl p-10 text-center">
            <div className="text-4xl mb-3">🌱</div>
            <h3 className="font-bold text-lg">
              No communities found
            </h3>
            <p className="text-sm text-[#89958A] mt-2">
              Try another search or discover a different category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {visibleCommunities.map((community) => {
              const isJoined = joinedIds.includes(community.id);

              return (
                <article
                  key={community.id}
                  className="bg-white dark:bg-[#1A231C] border border-[#E5ECE5] dark:border-[#2D3A2F] rounded-2xl p-5 hover:shadow-lg hover:shadow-green-900/5 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#EDF5ED] dark:bg-[#293B2C] flex items-center justify-center text-3xl">
                      {community.icon}
                    </div>

                    <span className="text-[11px] font-semibold bg-[#EFF6EF] dark:bg-[#293B2C] text-[#598260] dark:text-[#B9EF80] px-3 py-1.5 rounded-full">
                      {community.category}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold mt-5">
                    {community.name}
                  </h2>

                  <p className="text-sm text-[#849085] dark:text-[#A1ADA3] mt-2 leading-6 min-h-[48px]">
                    {community.description}
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#89958A] dark:text-[#A1ADA3]">
                      <span>♧ {community.members} members</span>
                      <span>💬 {community.groups.length} groups</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {community.groups.slice(0, 3).map((group) => (
                        <span
                          key={group}
                          className="bg-[#F1F5F0] dark:bg-[#253127] text-[#718274] dark:text-[#B8C8B8] px-2.5 py-1.5 rounded-lg text-[10px] font-medium"
                        >
                          {group}
                        </span>
                      ))}

                      {community.groups.length > 3 && (
                        <span className="text-[10px] text-[#89958A] px-1 py-1.5">
                          +{community.groups.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#EDF1ED] dark:border-[#2D3A2F] mt-5 pt-4">
                    {isJoined ? (
                      <div className="flex items-center justify-between gap-3">
                        <Link
                          to={`/communities/${community.id}`}
                          className="text-sm font-semibold text-[#477F60] dark:text-[#B9EF80] hover:underline"
                        >
                          Open Community →
                        </Link>

                        <button
                          onClick={() => leaveCommunity(community.id)}
                          className="text-xs font-semibold text-[#89958A] hover:text-red-500 transition"
                        >
                          Leave
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => joinCommunity(community.id)}
                        className="w-full bg-[#477F60] dark:bg-[#B9EF80] text-white dark:text-[#172016] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] transition"
                      >
                        + Join Community
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Create community modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-[#1A231C] rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  Create a Community
                </h2>
                <p className="text-xs text-[#89958A] mt-1">
                  Bring students with similar interests together.
                </p>
              </div>

              <button
                onClick={() => setShowCreate(false)}
                className="text-2xl text-[#89958A] hover:text-red-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={createCommunity} className="space-y-4">
              <div>
                <label className="text-xs font-semibold block mb-2">
                  Community name
                </label>
                <input
                  required
                  maxLength={45}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="e.g. Cloud Computing Club"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-2">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                  className={inputStyle}
                >
                  {categories
                    .filter((item) => item !== "All")
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-2">
                  Description
                </label>
                <textarea
                  required
                  maxLength={180}
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="What is this community about?"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-2">
                  Choose an icon
                </label>

                <div className="flex flex-wrap gap-2">
                  {[
                    "🌱",
                    "🤖",
                    "💻",
                    "🚀",
                    "🎨",
                    "🔐",
                    "⚙️",
                    "📚",
                    "🎮",
                    "🌍",
                  ].map((icon) => (
                    <button
                      type="button"
                      key={icon}
                      onClick={() => setForm({ ...form, icon })}
                      className={`w-11 h-11 rounded-xl text-xl ${
                        form.icon === icon
                          ? "bg-[#DDEEDC] dark:bg-[#344B37] ring-2 ring-[#75A77B]"
                          : "bg-[#F2F6F1] dark:bg-[#253127]"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#F0F6EF] dark:bg-[#253127] rounded-xl p-3 text-xs text-[#63836A] dark:text-[#B9EF80]">
                An Announcements group will be created automatically.
                You'll become the community admin.
              </div>

              <button
                type="submit"
                className="w-full bg-[#477F60] dark:bg-[#B9EF80] text-white dark:text-[#172016] py-3 rounded-xl font-semibold text-sm hover:bg-[#35694D] dark:hover:bg-[#CDF9A0] transition"
              >
                Create Community
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Communities;