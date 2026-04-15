import React from "react";
import { motion } from "framer-motion";

export default function MessageBubble({ msg }) {
  const isUser = msg.sender === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`
          px-4 py-3 rounded-2xl max-w-[70%] text-sm leading-relaxed
          ${isUser 
            ? "bg-[#2a2a2a] text-white" 
            : "bg-[#161616] text-gray-200 border border-[#2a2a2a]"
          }
        `}
      >
        {msg.text}
      </div>
    </motion.div>
  );
}