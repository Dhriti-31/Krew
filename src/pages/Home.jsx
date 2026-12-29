
import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [drawerOpen, setDrawerOpen] = useState(true);

  const features = [
    {
      icon: "✳",
      title: "Discover Projects",
      description:
        "Find exciting ideas, explore different domains, and discover projects worth being part of.",
    },
    {
      icon: "◎",
      title: "Find Your People",
      description:
        "Meet students with different skills, shared interests, and the motivation to create.",
    },
    {
      icon: "↗",
      title: "Build Together",
      description:
        "Bring your ideas to life with a team, one milestone at a time.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7F1] text-[#171B16] dark:bg-[#101510] dark:text-[#EDF4EA] overflow-x-hidden transition-colors duration-300">
      <style>{`
        @keyframes curtainDrop {
          0% { transform: translateY(-110%); opacity: 0; }
          70% { transform: translateY(12px); opacity: 1; }
          85% { transform: translateY(-5px); }
          100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-5deg); }
          50% { transform: translateY(-18px) rotate(2deg); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(8deg); }
          50% { transform: translateY(14px) rotate(-4deg); }
        }

        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .curtain-enter {
          animation: curtainDrop 1.25s cubic-bezier(.22,1,.36,1) both;
        }

        .float-one { animation: float 6s ease-in-out infinite; }
        .float-two { animation: floatSlow 7s ease-in-out infinite; }
        .orbit { animation: orbit 28s linear infinite; }

        .drawer-panel {
          transition: height 750ms cubic-bezier(.22,1,.36,1);
        }

        @media (prefers-reduced-motion: reduce) {
          .curtain-enter, .float-one, .float-two, .orbit {
            animation: none;
          }
        }
      `}</style>

      {/* FLOATING HERO DRAWER */}
      <section className="relative mx-3 sm:mx-6 lg:mx-10 mt-4 z-10 curtain-enter">
        <div
          className="drawer-panel relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-[#090C09] text-white shadow-[0_25px_70px_rgba(20,30,15,0.2)] border border-[#30382D]"
          style={{
            height: drawerOpen ? "calc(100svh - 2rem)" : "76px",
          }}
        >
          {/* COLLAPSED MINI NAVBAR */}
          {!drawerOpen && (
            <div className="absolute inset-0 h-[76px] px-5 sm:px-10 flex items-center">
              <Link to="/" className="text-2xl font-bold tracking-tight">
                krew<span className="text-[#B9EF80]">.</span>
              </Link>

              <span className="absolute left-1/2 -translate-x-1/2 text-sm text-[#B9EF80] font-medium hidden sm:block">
                Explore Krew
              </span>
            </div>
          )}

          {/* EXPANDED DRAWER CONTENT */}
          {drawerOpen && (
            <>
              {/* NAVBAR */}
              <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-14">
                <nav className="flex items-center justify-between py-5 sm:py-6">
                  <Link to="/" className="text-3xl font-bold tracking-tight">
                    krew<span className="text-[#B9EF80]">.</span>
                  </Link>

                  <div className="hidden md:flex items-center gap-9 text-sm text-white/60">
                    <a href="#features" className="hover:text-[#B9EF80] transition">Features</a>
                    <a href="#about" className="hover:text-[#B9EF80] transition">About</a>
                    <a href="#community" className="hover:text-[#B9EF80] transition">Community</a>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-5">
                    <Link to="/login" className="text-sm text-white/80 hover:text-white transition">
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      className="bg-[#B9EF80] text-[#172016] px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#CDF9A0] transition"
                    >
                      Get started
                    </Link>
                  </div>
                </nav>
              </div>

              {/* HERO CONTENT */}
              <div
                className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 grid lg:grid-cols-2 items-center gap-3 sm:gap-8"
                style={{ height: "calc(100% - 82px)" }}
              >
                {/* LEFT SIDE */}
                <div className="relative z-10 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
                  <h1 className="text-[clamp(2.8rem,6.5vw,5.8rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
                    Great ideas
                    <br />
                    deserve
                    <br />
                    <span className="text-[#B9EF80] italic font-medium">
                      great people.
                    </span>
                  </h1>

                  <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 mt-7 sm:mt-10 w-full sm:w-auto">
                    <Link
                      to="/signup"
                      className="bg-[#B9EF80] text-[#172016] px-7 py-3.5 sm:py-4 rounded-full font-semibold hover:bg-[#CDF9A0] transition text-center"
                    >
                      Find your Krew <span className="ml-2">↗</span>
                    </Link>

                    <Link
                      to="/dashboard"
                      className="border border-white/20 text-white px-7 py-3.5 sm:py-4 rounded-full font-medium hover:bg-white/10 transition text-center"
                    >
                      Explore Krew
                    </Link>
                  </div>
                </div>

                {/* RIGHT SIDE - GLASS SCULPTURE */}
                <div className="relative h-[220px] sm:h-[320px] lg:h-full flex items-center justify-center overflow-hidden">
                  <div className="absolute w-[240px] sm:w-[350px] h-[240px] sm:h-[350px] rounded-full bg-[#9BCB75]/10 blur-[85px]" />
                  <div className="absolute w-[210px] sm:w-[340px] h-[210px] sm:h-[340px] border border-[#B9EF80]/15 rounded-full orbit" />
                  <div className="absolute w-[175px] sm:w-[280px] h-[175px] sm:h-[280px] border border-white/10 rounded-full rotate-45" />

                  <div className="relative w-40 h-48 sm:w-56 sm:h-72 float-one">
                    <div className="absolute inset-0 rounded-[48%] border-[17px] sm:border-[24px] border-[#D5E7C8]/30 shadow-[inset_0_0_35px_rgba(210,240,190,0.25),0_0_45px_rgba(185,239,128,0.12)] backdrop-blur-md rotate-[35deg]" />
                    <div className="absolute inset-5 rounded-[48%] border-[12px] border-white/10 rotate-[-25deg]" />
                    <div className="absolute top-8 left-10 w-20 h-28 sm:w-28 sm:h-44 rounded-full bg-gradient-to-br from-[#E4F4D5]/40 via-[#9BBF82]/10 to-transparent blur-sm" />
                  </div>

                  <div className="absolute top-[12%] right-[12%] w-10 h-10 sm:w-16 sm:h-16 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl rotate-12 float-two" />
                  <div className="absolute bottom-[14%] left-[8%] w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#B9EF80]/60 blur-[1px] float-two" />
                  <div className="absolute top-[20%] left-[10%] w-3 h-3 rounded-full bg-white/70" />
                  <div className="absolute bottom-[20%] right-[10%] w-2 h-2 rounded-full bg-[#B9EF80]" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* DRAWER CONTROL ARROW */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          aria-label={drawerOpen ? "Collapse hero drawer" : "Expand hero drawer"}
          className={`absolute z-20 w-12 h-12 rounded-full bg-[#B9EF80] text-[#172016] flex items-center justify-center shadow-[0_8px_25px_rgba(0,0,0,0.2)] hover:bg-[#CDF9A0] hover:scale-110 transition-all duration-300 ${
            drawerOpen
              ? "left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2"
              : "right-4 top-1/2 -translate-y-1/2"
          }`}
        >
          <span className="text-2xl leading-none">
            {drawerOpen ? "⌄" : "⌃"}
          </span>
        </button>
      </section>

      {/* INTRODUCTION */}
      <section
        id="about"
        className="bg-[#F6F7F1] dark:bg-[#101510] px-5 sm:px-8 pt-24 pb-16 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="text-[#789568] dark:text-[#B9EF80] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              A little about us
            </p>

            <p className="text-[#687064] dark:text-[#A1ADA3] text-base sm:text-lg leading-relaxed mt-6 max-w-2xl mx-auto">
              Krew is where curious minds meet ambitious ideas. Find people
              who share your spark, bring different skills to the table, and
              turn those "what ifs" into something real. Got an idea at 2 AM?
              A project you've been dreaming about? Or just the urge to build
              something cool? There's "krew" for it. Because the best things
              are rarely built alone.
            </p>
          </div>

          {/* FLOATING BENEFIT PILLS */}
          <div className="relative max-w-5xl mx-auto min-h-[230px] sm:min-h-[250px] mb-16">
            <div className="absolute top-2 left-[4%] sm:left-[12%] rotate-[-8deg]">
              <span className="inline-block bg-[#DDECCF] dark:bg-[#293B2C] text-[#425B37] dark:text-[#C6E9B3] px-5 sm:px-7 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm">
                ✳ Discover Projects
              </span>
            </div>

            <div className="absolute top-6 right-[2%] sm:right-[12%] rotate-[7deg]">
              <span className="inline-block bg-[#E8EBDD] dark:bg-[#30392C] text-[#485542] dark:text-[#D0D9B9] px-5 sm:px-7 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm">
                ◎ Find Collaborators
              </span>
            </div>

            <div className="absolute top-[85px] left-[18%] sm:left-[27%] rotate-[5deg]">
              <span className="inline-block bg-[#B9EF80] text-[#263A20] px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-semibold shadow-sm">
                ↗ Build Teams
              </span>
            </div>

            <div className="absolute top-[105px] right-[4%] sm:right-[17%] rotate-[-6deg]">
              <span className="inline-block bg-white dark:bg-[#1A231C] text-[#4B5944] dark:text-[#D0DCCF] border border-[#E5E9DF] dark:border-[#344136] px-5 sm:px-7 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm">
                ♡ Share Ideas
              </span>
            </div>

            <div className="absolute bottom-8 left-[5%] sm:left-[16%] rotate-[6deg]">
              <span className="inline-block bg-[#E8EBDD] dark:bg-[#30392C] text-[#485542] dark:text-[#D0D9B9] px-5 sm:px-7 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm">
                ✧ Learn Together
              </span>
            </div>

            <div className="absolute bottom-4 right-[5%] sm:right-[15%] rotate-[-7deg]">
              <span className="inline-block bg-[#DDECCF] dark:bg-[#293B2C] text-[#425B37] dark:text-[#C6E9B3] px-5 sm:px-7 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm">
                ⬡ Showcase Work
              </span>
            </div>
          </div>

          {/* FEATURE CARDS */}
          <div id="features" className="grid md:grid-cols-3 gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#111510] dark:bg-[#1A231C] border border-transparent dark:border-[#2D3A2F] text-white rounded-[28px] p-8 sm:p-9 min-h-[270px] hover:-translate-y-2 transition duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#B9EF80] text-[#172016] flex items-center justify-center text-2xl mb-9">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-white/55 dark:text-[#A1ADA3] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section
        id="community"
        className="bg-[#F6F7F1] dark:bg-[#101510] px-5 sm:px-8 pb-24 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto rounded-[32px] bg-[#DDECCF] dark:bg-[#1D2A1F] border border-transparent dark:border-[#344136] px-7 sm:px-14 py-16 text-center transition-colors">
          <p className="text-[#68835B] dark:text-[#B9EF80] text-xs font-bold tracking-[0.2em] uppercase mb-5">
            Your next chapter starts here
          </p>

          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#171B16] dark:text-[#EDF4EA]">
            Don't build alone.
          </h2>

          <p className="text-[#58664F] dark:text-[#A1ADA3] mt-5 mb-9">
            Find your people. Create something meaningful.
          </p>

          <Link
            to="/signup"
            className="inline-block bg-[#111510] dark:bg-[#B9EF80] text-white dark:text-[#172016] px-8 py-4 rounded-full font-semibold hover:bg-[#30392C] dark:hover:bg-[#CDF9A0] transition"
          >
            Join Krew <span className="ml-2">↗</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#090C09] text-white px-6 sm:px-8 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-bold">
            krew<span className="text-[#B9EF80]">.</span>
          </Link>

          <p className="text-white/50 text-sm">
            Find your people. Build your ideas.
          </p>

          <p className="text-white/40 text-xs">
            © 2026 Krew. Made for creators.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
