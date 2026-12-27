
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-[#0B0B12] text-white overflow-hidden">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">
          krew<span className="text-[#8B5CF6]">.</span>
        </h1>

        <div className="hidden md:flex items-center gap-10 text-gray-400 text-sm">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#community" className="hover:text-white transition">Community</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm text-gray-300 hover:text-white">
            Log in
          </Link>
          <Link
            to="/signup"
            className="bg-[#8B5CF6] hover:bg-violet-500 px-5 py-2.5 rounded-xl text-sm font-semibold transition"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 pt-24 pb-28 text-center relative">

        <div className="absolute w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full top-10 left-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative">
          <span className="inline-block border border-purple-500/30 bg-purple-500/10 text-purple-300 px-4 py-2 rounded-full text-sm mb-8">
            ✦ Built for students who build
          </span>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight max-w-4xl mx-auto">
            Great ideas deserve
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-300">
              great people.
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
            Find talented people, discover exciting projects, and build
            something meaningful together. Your next great collaboration
            starts here.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link
              to="/signup"
              className="bg-[#8B5CF6] hover:bg-violet-500 px-8 py-4 rounded-xl font-semibold transition"
            >
              Find your Krew →
            </Link>

            <Link
  to="/dashboard"
  className="border border-white/15 hover:bg-white/5 px-8 py-4 rounded-xl font-semibold transition"
>
  Explore Krew
</Link>
          </div>

          <p className="text-gray-600 text-xs mt-6">
            Made for the KIIT student community.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-20 border-t border-white/10">
        <div className="text-center mb-14">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest">
            One platform. Endless possibilities.
          </p>
          <h3 className="text-3xl md:text-4xl font-bold mt-4">
            Everything starts with a connection.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-[#171722] border border-white/5 rounded-2xl p-8 hover:border-purple-500/40 transition">
            <div className="text-3xl mb-6">✦</div>
            <h4 className="text-xl font-semibold mb-3">Discover Projects</h4>
            <p className="text-gray-400 leading-relaxed text-sm">
              Explore ideas across different domains and find projects
              that match your interests.
            </p>
          </div>

          <div className="bg-[#171722] border border-white/5 rounded-2xl p-8 hover:border-purple-500/40 transition">
            <div className="text-3xl mb-6">◎</div>
            <h4 className="text-xl font-semibold mb-3">Find Your People</h4>
            <p className="text-gray-400 leading-relaxed text-sm">
              Connect with students who bring different skills,
              perspectives, and ambitions.
            </p>
          </div>

          <div className="bg-[#171722] border border-white/5 rounded-2xl p-8 hover:border-purple-500/40 transition">
            <div className="text-3xl mb-6">↗</div>
            <h4 className="text-xl font-semibold mb-3">Build Together</h4>
            <p className="text-gray-400 leading-relaxed text-sm">
              Create teams, collaborate on ideas, and turn plans
              into real projects.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section id="community" className="px-8 py-24">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-br from-[#211638] to-[#171722] border border-purple-500/20 rounded-3xl px-8 py-16">
          <h3 className="text-3xl md:text-5xl font-bold">
            Don't build alone.
          </h3>
          <p className="text-gray-400 mt-5 mb-9">
            Your next idea could start with the right person.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-[#8B5CF6] hover:bg-violet-500 px-8 py-4 rounded-xl font-semibold transition"
          >
            Join Krew →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-500">
          <p className="text-white font-bold text-lg">
            krew<span className="text-purple-500">.</span>
          </p>
          <p>Find your people. Build your ideas.</p>
          <p>© 2026 Krew. Made for creators.</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
