import React, { useState, useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";
import API from "../services/api";

const initialResume = {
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
};

export default function ChatBox({ onResumeUpdate, onCompleteChange }) {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi 👋 I'm your AI Resume Assistant. What's your name?",
    },
  ]);

  const bottomRef = useRef(null);

  // ✅ Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text) => {
    if (!text.trim() || loading) return;

    setLoading(true);
    const updatedMessages = [...messages, { sender: "user", text }];
    setMessages(updatedMessages);

    // ✅ Convert messages to OpenAI format
    const formattedMessages = updatedMessages.map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text,
    }));

    // ✅ Show typing indicator
    setMessages([
      ...updatedMessages,
      { sender: "bot", text: "Typing..." },
    ]);

    try {
      const res = await API.post("/chat", {
        messages: formattedMessages,
      });

      const nextResume = res.data?.resume || initialResume;
      onResumeUpdate?.((prev) => ({ ...prev, ...nextResume }));
      onCompleteChange?.(Boolean(res.data?.complete));

      // ✅ Replace typing with actual response
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { sender: "bot", text: res.data.reply || "" },
      ]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev.slice(0, -1),
        { sender: "bot", text: "Something went wrong ❌" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-col bg-black">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:p-4 space-y-3">
        {messages.map((msg, index) => (
          <MessageBubble key={index} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Box */}
      <div className="border-t border-[#222] bg-black/5 p-3 sm:p-4">
        <InputBox onSend={handleSend} loading={loading} />
      </div>
    </div>
  );
}