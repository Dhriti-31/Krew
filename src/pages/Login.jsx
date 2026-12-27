
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex">

      {/* Left branding section */}
      <div className="hidden lg:flex w-1/2 bg-[#0B0B12] text-white flex-col justify-between p-16">

        <h1 className="text-4xl font-extrabold">
          krew<span className="text-[#8B5CF6]">.</span>
        </h1>

        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Great things happen when people connect.
          </h2>

          <p className="text-gray-400 text-lg max-w-md leading-relaxed">
            Find your people, discover exciting ideas, and build something
            meaningful together.
          </p>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Krew. Built for creators.
        </p>
      </div>

      {/* Right login section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">

        <div className="w-full max-w-md">

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome back!
            </h2>

            <p className="text-gray-500 mt-2">
              Sign in to continue building with your krew.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Personal Email
              </label>

              <input
                type="email"
                required
                placeholder="yourname@kiit.ac.in"
                className="w-full text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <button type="button" className="text-sm text-[#8B5CF6] font-semibold">
                  Forgot password?
                </button>
              </div>

              <input
                type="password"
                required
                placeholder="Enter your password"
                className="w-full text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-200 transition"
            >
              Sign in
            </button>

          </form>

          <p className="text-center text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#8B5CF6] font-semibold">
              Create account
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-12">
            By continuing, you agree to Krew's Terms of Service and Privacy Policy.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
