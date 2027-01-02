
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("krew_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("krew_token");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const data = await api.get("/auth/me");
        const currentUser = data.user || data;

        setUser(currentUser);
        localStorage.setItem("krew_user", JSON.stringify(currentUser));
      } catch (error) {
        localStorage.removeItem("krew_token");
        localStorage.removeItem("krew_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  const login = (data) => {
    localStorage.setItem("krew_token", data.token);
    localStorage.setItem("krew_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("krew_token");
    localStorage.removeItem("krew_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
