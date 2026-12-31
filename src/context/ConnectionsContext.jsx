
import { createContext, useContext, useEffect, useState } from "react";

const ConnectionsContext = createContext();

const demoReceivedRequests = [
  {
    id: "demo-ananya",
    name: "Ananya Das",
    year: "1st Year",
    branch: "CSE",
    initials: "AD",
    skills: ["Python", "Machine Learning", "C"],
    interests: ["AI & Machine Learning", "Data Science"],
    projects: 2,
  },
  {
    id: "demo-kabir",
    name: "Kabir Singh",
    year: "2nd Year",
    branch: "CSE",
    initials: "KS",
    skills: ["Python", "React", "Firebase"],
    interests: ["Full Stack Development", "Startup Ideas"],
    projects: 3,
  },
];

export function ConnectionsProvider({ children }) {
  const [requests, setRequests] = useState(() => {
    try {
      const saved = localStorage.getItem("krew-connections");
      return saved
        ? JSON.parse(saved)
        : {
            received: demoReceivedRequests,
            sent: [],
            accepted: [],
          };
    } catch {
      return {
        received: demoReceivedRequests,
        sent: [],
        accepted: [],
      };
    }
  });

  useEffect(() => {
    localStorage.setItem("krew-connections", JSON.stringify(requests));
  }, [requests]);

  const sendRequest = (student) => {
    setRequests((previous) => {
      const alreadySent = previous.sent.some(
        (item) => item.name === student.name
      );
      const alreadyConnected = previous.accepted.some(
        (item) => item.name === student.name
      );

      if (alreadySent || alreadyConnected) return previous;

      return {
        ...previous,
        sent: [
          ...previous.sent,
          { ...student, id: `sent-${Date.now()}` },
        ],
      };
    });
  };

  const cancelRequest = (id) => {
    setRequests((previous) => ({
      ...previous,
      sent: previous.sent.filter((item) => item.id !== id),
    }));
  };

  const acceptRequest = (id) => {
    setRequests((previous) => {
      const request = previous.received.find((item) => item.id === id);

      if (!request) return previous;

      return {
        ...previous,
        received: previous.received.filter((item) => item.id !== id),
        accepted: [...previous.accepted, request],
      };
    });
  };

  const declineRequest = (id) => {
    setRequests((previous) => ({
      ...previous,
      received: previous.received.filter((item) => item.id !== id),
    }));
  };

  const removeConnection = (id) => {
    setRequests((previous) => ({
      ...previous,
      accepted: previous.accepted.filter((item) => item.id !== id),
    }));
  };

  return (
    <ConnectionsContext.Provider
      value={{
        receivedRequests: requests.received,
        sentRequests: requests.sent,
        acceptedConnections: requests.accepted,
        sendRequest,
        cancelRequest,
        acceptRequest,
        declineRequest,
        removeConnection,
      }}
    >
      {children}
    </ConnectionsContext.Provider>
  );
}

export function useConnections() {
  const context = useContext(ConnectionsContext);

  if (!context) {
    throw new Error("useConnections must be used inside ConnectionsProvider");
  }

  return context;
}
