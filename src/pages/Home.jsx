import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem("authToken"));

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white font-sans">

      {/* Navbar */}
      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-6">
        <h1 className="text-xl font-semibold tracking-wide">
          ResumeAI
        </h1>
        <div className="flex items-center gap-4 self-start sm:self-auto">
          <button
            onClick={() => navigate("/login")}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Register
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center px-4 mt-14 sm:px-6 sm:mt-20">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl"
        >
          Craft a resume that actually feels like{" "}
          <span className="text-gray-400">you.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 sm:mt-6 sm:text-lg"
        >
          A thoughtful resume builder designed to help you express your story clearly,
          professionally, and without the noise.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
          className="mt-8 w-full rounded-full bg-white px-8 py-3 font-medium text-black transition hover:bg-gray-200 sm:mt-10 sm:w-auto"
        >
          Start Building
        </motion.button>
      </div>

      {/* Features */}
      <div className="mx-auto mt-20 grid max-w-6xl gap-4 px-4 sm:mt-28 sm:grid-cols-2 sm:gap-6 sm:px-10 lg:grid-cols-3">

        {[
          {
            title: "Thoughtful Writing",
            desc: "AI helps refine your words without removing your personality."
          },
          {
            title: "Clean Layouts",
            desc: "Minimal, readable templates designed for real hiring managers."
          },
          {
            title: "Guided Experience",
            desc: "Step-by-step flow so you never feel lost while building."
          }
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-2xl border border-[#2a2a2a] bg-[#161616] p-5 transition hover:border-gray-500 sm:p-6"
          >
            <h3 className="text-lg font-semibold mb-2">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* About */}
      <div className="mx-auto mt-24 max-w-3xl px-4 pb-20 text-center sm:mt-32 sm:px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-5 text-xl font-semibold sm:mb-6 sm:text-2xl"
        >
          A more human way to build resumes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gray-400 leading-relaxed"
        >
          Most resume tools focus on speed. We focus on clarity.

          <br /><br />

          This builder helps you think through your experience, structure it well,
          and present it in a way that feels natural and professional — not robotic.

          <br /><br />

          It’s not about generating content. It’s about helping you communicate better.
        </motion.p>
      </div>

    </div>
  );
}