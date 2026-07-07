export default function AboutUs() {
  return (
   <div className="aboutfile-bg font-simple min-h-screen pt-24 px-4 flex items-center justify-center">

      <div className="w-full max-w-[980px] rounded-2xl border border-white/20 bg-black/55 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,0,0,0.7)] text-white overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 hover:shadow-[0_0_55px_rgba(255,105,180,0.35)]" />
            <p className="uppercase tracking-[0.25em] text-sm text-white/70">
              Subject File
            </p>
          </div>

          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
            Case ID: VC-06
          </p>
        </div>

        {/* Body */}
        <div className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
             <h1 className="font-gta text-5xl md:text-7xl uppercase leading-none">
            <span className="bg-gradient-to-r from-pink-300 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent drop-hover:shadow-[0_0_55px_rgba(255,105,180,0.35)]">
                GTA VI
                </span>
            </h1>
              <p className="mt-2 text-white/70 tracking-wide">
                Vice City • Open World Action
              </p>
            </div>

            <div className="flex flex-col gap-2 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="text-white/60">Status:</span>
                <span className="px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-200 font-semibold">
                  ACTIVE
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-white/60">Location:</span>
                <span className="text-white font-semibold">Vice City</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-white/60">Threat Level:</span>
                <span className="text-yellow-300 font-black tracking-widest">
                  ★★★★★
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Description */}
          <div className="mt-8">
            <h2 className="uppercase tracking-[0.25em] text-white/70 text-sm">
              Description
            </h2>

            <p className="mt-3 text-base md:text-lg leading-relaxed text-white/90">
              Welcome to a living, breathing city where every street tells a
              story. GTA VI drops you into Vice City — a neon-soaked open world
              packed with fast cars, high-risk missions, and choices that shape
              your reputation. Play your way: build alliances, chase power, and
              decide how far you’re willing to go.
            </p>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h2 className="uppercase tracking-[0.25em] text-white/70 text-sm">
              Features
            </h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Open World Exploration",
                "Multiple Characters",
                "Choices Matter",
                "Dynamic Story & Missions",
                "Street Races & Heists",
                "Weapons, Cars & Customization",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="text-cyan-300 text-lg">✔</span>
                  <span className="text-white/90 font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-white/70">
              Your choices define your legacy in Vice City.
            </p>

            <button className="gta-login-btn px-6 py-3 text-lg">
              Join the City
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
