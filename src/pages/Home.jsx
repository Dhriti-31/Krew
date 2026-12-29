
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAF7] text-[#202820] overflow-hidden">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold tracking-tight">
          krew<span className="text-[#6B9B70]">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-10 text-[#667366] text-sm font-medium">
          <a href="#features" className="hover:text-[#477A55] transition">Features</a>
          <a href="#about" className="hover:text-[#477A55] transition">About</a>
          <a href="#community" className="hover:text-[#477A55] transition">Community</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-semibold text-[#344536] hover:text-[#477A55]">
            Log in
          </Link>
          <Link
            to="/signup"
            className="bg-[#477A55] hover:bg-[#365F41] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 md:pt-28 pb-24 text-center relative">

        <div className="absolute w-96 h-96 bg-[#C9DFC8]/50 blur-[110px] rounded-full top-10 left-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative">
          <span className="inline-block border border-[#D5E5D3] bg-[#EAF3E8] text-[#477A55] px-4 py-2 rounded-full text-sm font-medium mb-8">
            ✦ Built for students who build
          </span>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight max-w-4xl mx-auto text-[#202820]">
            Great ideas deserve
            <span className="block text-[#56845D]">
              great people.
            </span>
          </h2>

          <p className="text-[#687468] text-base md:text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
            Find talented people, discover exciting projects, and build
            something meaningful together. Your next great collaboration
            starts here.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link
              to="/signup"
              className="bg-[#477A55] hover:bg-[#365F41] text-white px-8 py-4 rounded-xl font-semibold transition shadow-md shadow-green-900/10"
            >
              Find your Krew →
            </Link>

            <Link
              to="/dashboard"
              className="bg-white border border-[#DCE5DA] text-[#344536] hover:bg-[#EDF4EB] px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Krew
            </Link>
          </div>

          <p className="text-[#8A968A] text-xs mt-6">
            Made for the KIIT student community.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-8 py-20 border-t border-[#E5EBE2]">
        <div className="text-center mb-14">
          <p className="text-[#6B956F] text-sm font-semibold uppercase tracking-widest">
            One platform. Endless possibilities.
          </p>
          <h3 className="text-3xl md:text-4xl font-bold mt-4 text-[#202820]">
            Everything starts with a connection.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border border-[#E3EAE0] rounded-2xl p-8 hover:border-[#A9C9A7] hover:shadow-lg hover:shadow-green-900/5 transition">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3E8] text-[#56845D] flex items-center justify-center text-2xl mb-6">✦</div>
            <h4 className="text-xl font-semibold mb-3">Discover Projects</h4>
            <p className="text-[#718071] leading-relaxed text-sm">
              Explore ideas across different domains and find projects
              that match your interests.
            </p>
          </div>

          <div className="bg-white border border-[#E3EAE0] rounded-2xl p-8 hover:border-[#A9C9A7] hover:shadow-lg hover:shadow-green-900/5 transition">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3E8] text-[#56845D] flex items-center justify-center text-2xl mb-6">◎</div>
            <h4 className="text-xl font-semibold mb-3">Find Your People</h4>
            <p className="text-[#718071] leading-relaxed text-sm">
              Connect with students who bring different skills,
              perspectives, and ambitions.
            </p>
          </div>

          <div className="bg-white border border-[#E3EAE0] rounded-2xl p-8 hover:border-[#A9C9A7] hover:shadow-lg hover:shadow-green-900/5 transition">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3E8] text-[#56845D] flex items-center justify-center text-2xl mb-6">↗</div>
            <h4 className="text-xl font-semibold mb-3">Build Together</h4>
            <p className="text-[#718071] leading-relaxed text-sm">
              Create teams, collaborate on ideas, and turn plans
              into real projects.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section id="community" className="px-6 md:px-8 py-20">
        <div className="max-w-5xl mx-auto text-center bg-[#EAF3E8] border border-[#D8E7D5] rounded-3xl px-8 py-16">
          <h3 className="text-3xl md:text-5xl font-bold text-[#263B2A]">
            Don't build alone.
          </h3>
          <p className="text-[#687B68] mt-5 mb-9">
            Your next idea could start with the right person.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-[#477A55] hover:bg-[#365F41] text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Join Krew →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5EBE2] px-6 md:px-8 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-sm text-[#829082]">
          <p className="text-[#263B2A] font-bold text-lg">
            krew<span className="text-[#6B9B70]">.</span>
          </p>
          <p>Find your people. Build your ideas.</p>
          <p>© 2026 Krew. Made for creators.</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
