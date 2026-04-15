import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    file: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "file") {
      setForm({ ...form, file: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        profileImage: form.file ? form.file.name : "",
      };

      await API.post("/auth/register", payload);

      navigate("/");
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white flex items-center justify-center">

      {/* Container */}
      <div className="w-full max-w-md bg-[#111] border border-[#222] rounded-2xl p-8 shadow-lg">

        {/* Title */}
        <h1 className="text-2xl font-semibold mb-2">
          Create your account
        </h1>
        <p className="text-gray-400 text-sm mb-6">
          Start building your professional resume
        </p>

        {error ? (
          <div className="mb-4 rounded-lg border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        ) : null}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="text-sm text-gray-400">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 rounded-lg bg-[#0c0c0c] border border-[#222] focus:border-gray-500 outline-none text-sm"
              placeholder="Karan Kumar"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 rounded-lg bg-[#0c0c0c] border border-[#222] focus:border-gray-500 outline-none text-sm"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 rounded-lg bg-[#0c0c0c] border border-[#222] focus:border-gray-500 outline-none text-sm"
              placeholder="••••••••"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="text-sm text-gray-400">Profile Image</label>
            <input
              type="file"
              name="file"
              onChange={handleChange}
              className="w-full mt-1 text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#1f1f1f] file:text-white hover:file:bg-[#2a2a2a]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-white text-black py-2 rounded-lg font-medium hover:bg-gray-200 transition disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        {/* Footer */}
        <p className="text-gray-500 text-sm mt-6 text-center">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-white cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>

    </div>
  );
}