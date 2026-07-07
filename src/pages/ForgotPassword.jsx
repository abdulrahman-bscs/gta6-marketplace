import React, { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();

    // demo action (real backend nahi)
    alert(`Reset link (demo) sent to: ${email}`);
    setEmail("");
  };

  return (
    <div className="aboutfile-bg min-h-screen flex items-center justify-center px-4 font-simple">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-black/50 backdrop-blur-2xl p-8 text-white shadow-[0_0_60px_rgba(0,0,0,0.55)]">
        <h1 className="text-center text-4xl md:text-5xl font-black uppercase mb-2">
          <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
            Forgot Password
          </span>
        </h1>

        <p className="text-center text-white/70 mt-2 mb-8">
          Enter your email and we’ll send a reset link (demo).
        </p>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-4 pr-12 outline-none
                         focus:border-pink-400/70 focus:shadow-[0_0_25px_rgba(255,105,180,0.25)]"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70">
              ✉️
            </span>
          </div>

          <button type="submit" className="w-full gta-login-btn py-4 text-base md:text-lg">
            Send Reset Link
          </button>

          <div className="text-center text-white/70 text-sm">
            Back to{" "}
            <a
              href="/login"
              className="font-bold text-cyan-300 hover:text-pink-300 underline underline-offset-4"
            >
              Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
