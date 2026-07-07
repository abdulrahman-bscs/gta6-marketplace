import { useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/users/register";

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    nickname: "",
    role: "Driver",
    city: "Vice City",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
  e.preventDefault();

  if (
    !form.username ||
    !form.email ||
    !form.password ||
    !form.confirmPassword
  ) {
    alert("Please fill all required fields.");
    return;
  }

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    const res = await axios.post(API_URL, {
      username: form.username,
      email: form.email,
      password: form.password,
    });

    alert(res.data.message);

    navigate("/login");
  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
      "Registration failed"
    );
  }
};

  return (
    <div className="aboutfile-bg min-h-screen pt-28 px-6 pb-16 font-simple">
      <div className="max-w-xl mx-auto">
        <div className="rounded-3xl border border-white/15 bg-black/45 backdrop-blur-2xl p-7 md:p-9 text-white shadow-[0_0_40px_rgba(0,0,0,0.45)]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.35em] text-white/60 uppercase">
                Subject File
              </p>

              <h1 className="mt-2 text-4xl md:text-5xl font-black uppercase leading-none">
                <span className="bg-gradient-to-r from-pink-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(255,105,180,0.35)]">
                  Create Your Profile
                </span>
              </h1>

              <p className="mt-2 text-sm text-white/70">
                Setup your Vice City identity. Choose your role and enter your details.
              </p>
            </div>

            <div className="text-right text-xs text-white/60">
              <div>Case ID: VC-REG</div>
              <div className="mt-1">
                Status:{" "}
                <span className="inline-flex items-center rounded-full bg-cyan-300/20 px-2 py-0.5 text-cyan-200 border border-cyan-300/20">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Form */}
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {/* Username */}
            <Field label="Username *">
              <input
                name="username"
                value={form.username}
                onChange={onChange}
                placeholder="Enter username"
                className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-pink-400/60 focus:shadow-[0_0_18px_rgba(255,105,180,0.22)]"
              />
            </Field>

            {/* Email */}
            <Field label="Email *">
              <input
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="example@gmail.com"
                type="email"
                className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-cyan-300/60 focus:shadow-[0_0_18px_rgba(34,211,238,0.20)]"
              />
            </Field>

            {/* Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Password *">
                <input
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  placeholder="Create password"
                  type="password"
                  className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-pink-400/60 focus:shadow-[0_0_18px_rgba(255,105,180,0.22)]"
                />
              </Field>

              <Field label="Confirm Password *">
                <input
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={onChange}
                  placeholder="Confirm password"
                  type="password"
                  className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-pink-400/60 focus:shadow-[0_0_18px_rgba(255,105,180,0.22)]"
                />
              </Field>
            </div>

            {/* GTA extra fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Player Nickname">
                <input
                  name="nickname"
                  value={form.nickname}
                  onChange={onChange}
                  placeholder="NeonRider (optional)"
                  className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-white/30"
                />
              </Field>

              <Field label="Role">
                <select
                  name="role"
                  value={form.role}
                  onChange={onChange}
                  className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 outline-none focus:border-white/30"
                >
                  <option className="bg-black" value="Driver">
                    Driver
                  </option>
                  <option className="bg-black" value="Hacker">
                    Hacker
                  </option>
                  <option className="bg-black" value="Shooter">
                    Shooter
                  </option>
                  <option className="bg-black" value="Boss">
                    Boss
                  </option>
                </select>
              </Field>

              <Field label="City (Auto)">
                <input
                  name="city"
                  value={form.city}
                  readOnly
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white/70 cursor-not-allowed"
                />
              </Field>
            </div>

            {/* Button */}
            <button type="submit" className="mt-2 w-full gta-login-btn py-4 text-base">
              Create Profile
            </button>

            {/* Footer */}
            <div className="text-center text-sm text-white/70">
              Already have an account?{" "}
              <NavLink to="/login" className="underline hover:text-cyan-300">
                Login
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block mb-2 text-xs uppercase tracking-[0.25em] text-white/60">
        {label}
      </label>
      {children}
    </div>
  );
}