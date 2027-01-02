import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api.post("/auth/login", {
        email,
        password,
      });

     login(data);
     
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF7] dark:bg-[#101510] text-[#202820] dark:text-[#EDF4EA] transition-colors duration-300">

      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold tracking-tight">
          krew<span className="text-[#6B9B70] dark:text-[#B9EF80]">.</span>
        </Link>

        <Link
          to="/signup"
          className="text-sm font-semibold text-[#477A55] dark:text-[#B9EF80] hover:text-[#365F41] dark:hover:text-[#CDF9A0]"
        >
          Create an account →
        </Link>
      </nav>

      <div className="min-h-[85vh] flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          <div className="text-center mb-9">
            <div className="w-14 h-14 bg-[#E5F0E5] dark:bg-[#293B2C] rounded-2xl flex items-center justify-center text-2xl text-[#477A55] dark:text-[#B9EF80] mx-auto mb-5">
              ✦
            </div>

            <h2 className="text-3xl font-bold">
              Welcome back!
            </h2>

            <p className="text-[#718071] dark:text-[#A1ADA3] mt-3">
              Sign in to continue building with your krew.
            </p>
          </div>

          <div className="bg-white dark:bg-[#1A231C] border border-[#E3EAE0] dark:border-[#2D3A2F] rounded-3xl p-7 md:p-9 shadow-sm dark:shadow-black/20 transition-colors">

            <form className="space-y-5" onSubmit={handleLogin}>

              <div>
                <label className="block text-sm font-semibold text-[#344536] dark:text-[#D5E2D4] mb-2">
                  Personal Email
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@kiit.ac.in"
                  className="w-full text-[#202820] dark:text-[#EDF4EA] placeholder:text-[#A0AAA0] dark:placeholder:text-[#829083] bg-[#FBFCFA] dark:bg-[#101810] border border-[#E1E8DE] dark:border-[#344136] rounded-xl px-4 py-3.5 outline-none focus:border-[#82AD83] dark:focus:border-[#8DBB79] focus:ring-2 focus:ring-[#E5F0E5] dark:focus:ring-[#293B2C] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#344536] dark:text-[#D5E2D4] mb-2">
                  Password
                </label>

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full text-[#202820] dark:text-[#EDF4EA] placeholder:text-[#A0AAA0] dark:placeholder:text-[#829083] bg-[#FBFCFA] dark:bg-[#101810] border border-[#E1E8DE] dark:border-[#344136] rounded-xl px-4 py-3.5 outline-none focus:border-[#82AD83] dark:focus:border-[#8DBB79] focus:ring-2 focus:ring-[#E5F0E5] dark:focus:ring-[#293B2C] transition"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#477A55] dark:bg-[#B9EF80] hover:bg-[#365F41] dark:hover:bg-[#CDF9A0] disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-[#172016] font-semibold py-4 rounded-xl shadow-sm transition"
              >
                {loading ? "Signing in..." : "Sign in →"}
              </button>

            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="flex-1 h-px bg-[#E8EDE6] dark:bg-[#344136]" />
              <span className="text-xs text-[#9AA59A] dark:text-[#89998B]">
                NEW TO KREW?
              </span>
              <div className="flex-1 h-px bg-[#E8EDE6] dark:bg-[#344136]" />
            </div>

            <Link
              to="/signup"
              className="block text-center w-full border border-[#DCE7D9] dark:border-[#405343] hover:bg-[#F1F6EF] dark:hover:bg-[#293B2C] text-[#477A55] dark:text-[#B9EF80] font-semibold py-3.5 rounded-xl transition"
            >
              Create your account
            </Link>

          </div>

          <p className="text-center text-xs text-[#9AA59A] dark:text-[#89998B] mt-8 leading-relaxed">
            By continuing, you agree to Krew's Terms of Service and Privacy Policy.
          </p>

          <p className="text-center text-sm text-[#8A968A] dark:text-[#89998B] mt-6">
            Made for the KIIT student community.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;