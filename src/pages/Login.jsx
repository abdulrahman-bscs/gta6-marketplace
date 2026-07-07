import { useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/users/login";

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(API_URL, {
        email: form.email,
        password: form.password,
      });

      // Save token
      localStorage.setItem("token", res.data.token);

      // Save user
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login successful 🔥");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (
    <div className="aboutfile-bg min-h-screen flex items-center justify-center px-4 font-simple">

      {/* Glass Card */}
      <div className="w-full max-w-md rounded-2xl border border-white/20 
                      bg-black/45 backdrop-blur-2xl p-8 text-white
                      shadow-[0_0_40px_rgba(0,0,0,0.6)]">

        <h1 className="text-4xl font-black uppercase text-center mb-8">
          <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 
                           bg-clip-text text-transparent">
            Login
          </span>
        </h1>

        {/* Email */}
        <div className="mb-5 relative">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Enter your email"
            className="w-full rounded-full bg-transparent border border-white/30 
                       px-5 py-3 pr-12 text-white placeholder-white/70
                       focus:outline-none focus:border-pink-400"
          />

          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl">
            👤
          </span>
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="Enter your password"
            className="w-full rounded-full bg-transparent border border-white/30 
                       px-5 py-3 pr-12 text-white placeholder-white/70
                       focus:outline-none focus:border-cyan-400"
          />

          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl">
            🔒
          </span>
        </div>

        {/* Remember / Forgot */}
        <div className="flex justify-between items-center text-sm mb-6 text-white/80">

          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-pink-400" />
            Remember me
          </label>

          <NavLink to="/forgot" className="hover:underline">
            Forgot password?
          </NavLink>

        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full gta-login-btn py-3 text-black font-black uppercase tracking-wide"
        >
          Login
        </button>

        {/* Register */}
        <p className="mt-6 text-center text-sm text-white/80">
          Don’t have an account?{" "}

          <NavLink
            to="/register"
            className="underline hover:text-cyan-300"
          >
            Register
          </NavLink>

        </p>
      </div>
    </div>
  );
}