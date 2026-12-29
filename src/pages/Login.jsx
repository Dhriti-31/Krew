
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F8FAF7] text-[#202820]">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold tracking-tight">
          krew<span className="text-[#6B9B70]">.</span>
        </Link>

        <Link
          to="/signup"
          className="text-sm font-semibold text-[#477A55] hover:text-[#365F41]"
        >
          Create an account →
        </Link>
      </nav>

      {/* Login section */}
      <div className="min-h-[85vh] flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="text-center mb-9">
            <div className="w-14 h-14 bg-[#E5F0E5] rounded-2xl flex items-center justify-center text-2xl text-[#477A55] mx-auto mb-5">
              ✦
            </div>

            <h2 className="text-3xl font-bold text-[#202820]">
              Welcome back!
            </h2>

            <p className="text-[#718071] mt-3">
              Sign in to continue building with your krew.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white border border-[#E3EAE0] rounded-3xl p-7 md:p-9 shadow-sm">

            <form className="space-y-5" onSubmit={handleLogin}>

              <div>
                <label className="block text-sm font-semibold text-[#344536] mb-2">
                  Personal Email
                </label>

                <input
                  type="email"
                  required
                  placeholder="yourname@kiit.ac.in"
                  className="w-full text-[#202820] placeholder:text-[#A0AAA0] bg-[#FBFCFA] border border-[#E1E8DE] rounded-xl px-4 py-3.5 outline-none focus:border-[#82AD83] focus:ring-2 focus:ring-[#E5F0E5] transition"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-[#344536]">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-sm text-[#56845D] font-semibold hover:text-[#365F41]"
                  >
                    Forgot password?
                  </button>
                </div>

                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  className="w-full text-[#202820] placeholder:text-[#A0AAA0] bg-[#FBFCFA] border border-[#E1E8DE] rounded-xl px-4 py-3.5 outline-none focus:border-[#82AD83] focus:ring-2 focus:ring-[#E5F0E5] transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#477A55] hover:bg-[#365F41] text-white font-semibold py-4 rounded-xl shadow-sm transition"
              >
                Sign in →
              </button>

            </form>

            <div className="flex items-center gap-3 my-7">
              <div className="flex-1 h-px bg-[#E8EDE6]" />
              <span className="text-xs text-[#9AA59A]">NEW TO KREW?</span>
              <div className="flex-1 h-px bg-[#E8EDE6]" />
            </div>

            <Link
              to="/signup"
              className="block text-center w-full border border-[#DCE7D9] hover:bg-[#F1F6EF] text-[#477A55] font-semibold py-3.5 rounded-xl transition"
            >
              Create your account
            </Link>

          </div>

          <p className="text-center text-xs text-[#9AA59A] mt-8 leading-relaxed">
            By continuing, you agree to Krew's Terms of Service and Privacy Policy.
          </p>

          <p className="text-center text-sm text-[#8A968A] mt-6">
            Made for the KIIT student community.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
