import { useNavigate } from "react-router-dom";

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="aboutfile-bg min-h-screen pt-28 px-6 pb-16 font-simple flex items-center justify-center">
      <div className="w-full max-w-3xl rounded-3xl border border-white/15 bg-black/45 backdrop-blur-2xl p-8 md:p-12 text-white shadow-[0_0_60px_rgba(0,0,0,0.55)]">

        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h1 className="text-4xl md:text-6xl font-black uppercase">
            <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
              Coming Soon
            </span>
          </h1>

          <span className="px-4 py-2 rounded-full text-sm font-black uppercase bg-white/10 border border-white/15">
            GTA VI DLC
          </span>
        </div>

        <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed">
          This feature is under development. We are preparing something exciting
          for Vice City. 🔥
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="text-sm text-white/60 uppercase font-bold">Status</p>
            <p className="text-2xl font-black text-cyan-300 uppercase">Active</p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="text-sm text-white/60 uppercase font-bold">Release Date</p>
            <p className="text-2xl font-black text-pink-300 uppercase">November 19, 2026</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate("/login")}
            className="gta-login-btn w-full sm:w-auto px-8 py-4 text-base font-black uppercase"
          >
            Login to Unlock
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto px-8 py-4 text-base font-black uppercase rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 transition"
          >
            Back to Home
          </button>
        </div>

        <p className="mt-8 text-sm text-white/60">
          Tip: This page is perfect for demo submission ✅
        </p>
      </div>
    </div>
  );
}
