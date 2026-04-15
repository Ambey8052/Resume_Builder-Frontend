import React, { useState } from "react";
import ChatBox from "../components/ChatBox";
import ResumePreview from "../components/ResumePreview";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [mobilePanel, setMobilePanel] = useState("chat");
  const [resume, setResume] = useState({
    name: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: [],
    education: [],
    experience: [],
    projects: [],
  });
  const [complete, setComplete] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  return (
    <div className="h-screen flex flex-col bg-[#0c0c0c] text-white overflow-hidden">

      {/* MOBILE TOP BAR */}
      <div className="flex items-center justify-between border-b border-[#222] bg-[#111] px-4 py-3 md:hidden">
        <div>
          <div className="text-sm font-semibold">ResumeAI</div>
          <div className="text-[11px] text-gray-500">Build your resume</div>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-[#2a2a2a] px-3 py-2 text-xs text-gray-300"
        >
          Logout
        </button>
      </div>

      {/* MOBILE TOGGLE */}
      <div className="flex gap-2 border-b border-[#222] bg-[#0f0f0f] px-4 py-3 md:hidden">
        <button
          onClick={() => setMobilePanel("chat")}
          className={`flex-1 rounded-full px-4 py-2 text-sm transition ${
            mobilePanel === "chat"
              ? "bg-white text-black"
              : "bg-[#1a1a1a] text-gray-300"
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setMobilePanel("preview")}
          className={`flex-1 rounded-full px-4 py-2 text-sm transition ${
            mobilePanel === "preview"
              ? "bg-white text-black"
              : "bg-[#1a1a1a] text-gray-300"
          }`}
        >
          Resume
        </button>
      </div>

      {/* LEFT SIDEBAR */}
      <div className="w-[260px] bg-[#111] border-r border-[#222] p-4 hidden md:flex flex-col">
        
        <button className="bg-[#1f1f1f] hover:bg-[#2a2a2a] transition p-3 rounded-lg text-sm mb-4">
          + New Resume
        </button>

        <button
          onClick={handleLogout}
          className="mb-4 rounded-lg border border-[#2a2a2a] bg-transparent px-3 py-2 text-left text-sm text-gray-300 hover:bg-[#1f1f1f] transition"
        >
          Logout
        </button>

        <div className="text-gray-400 text-xs mb-2">Your Resumes</div>

        <div className="space-y-2 text-sm text-gray-300">
          <div className="p-2 rounded hover:bg-[#1f1f1f] cursor-pointer">
            Software Engineer Resume
          </div>
          <div className="p-2 rounded hover:bg-[#1f1f1f] cursor-pointer">
            Internship CV
          </div>
        </div>

        <div className="mt-auto text-xs text-gray-500">
          AI Resume Builder v1.0
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1 min-h-0 flex-col lg:flex-row">

        {/* CHAT AREA */}
        <div className={`${mobilePanel === "chat" ? "flex" : "hidden"} flex-1 flex-col min-h-0 md:flex`}>
          <ChatBox onResumeUpdate={setResume} onCompleteChange={setComplete} />
        </div>

        {/* RIGHT SIDE - RESUME PREVIEW */}
        <div className={`${mobilePanel === "preview" ? "flex" : "hidden"} flex-1 flex-col border-l border-[#222] p-4 min-h-0 md:hidden lg:flex lg:w-[380px] lg:p-5`}>
          
          <div className="sticky top-5">

            <h2 className="text-lg font-semibold mb-4 text-gray-200">
              Resume Preview
            </h2>

            <ResumePreview resume={resume} complete={complete} />

          </div>

        </div>

      </div>
    </div>
  );
}