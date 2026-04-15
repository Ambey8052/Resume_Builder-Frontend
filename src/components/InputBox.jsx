import React, { useState } from "react";

export default function InputBox({ onSend, loading }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col gap-2 bg-black sm:flex-row sm:items-center">
      <input
        type="text"
        placeholder="Type your answer..."
        className="flex-1 border border-[#2a2a2a] bg-[#0f0f0f] p-3 text-sm rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
      />

      <button
        onClick={handleSend}
        disabled={!input.trim() || loading}
        className={`w-full rounded-lg px-4 py-3 text-white transition sm:w-auto ${
          loading || !input.trim()
            ? "bg-[#1a1a1a] cursor-not-allowed"
            : "bg-indigo-500 hover:bg-indigo-600"
        }`}
      >
        {loading ? "..." : "Send"}
      </button>
    </div>
  );
}