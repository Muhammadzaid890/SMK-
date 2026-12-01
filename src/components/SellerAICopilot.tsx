"use client";

import { useState } from "react";
import { Sparkles, X, Send, ImagePlus, Loader2, CheckCircle2 } from "lucide-react";

export default function SellerAICopilot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string; actions?: string[] }[]>([
    {
      role: "ai",
      text: "Assalam-o-Alaikum! Main aapka Saddar Mall AI Assistant hoon. Mujhe bolein: 'Meri shop ki description likh do', 'Mera logo bana do', ya koi picture upload karke bolein 'Isko meri profile pic laga do'!",
    },
  ]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "ml_default");
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "xlmt4yyq";
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setImageUrl(data.secure_url);
      }
    } catch {
      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() && !imageUrl) return;
    const userMsg = input.trim() || "Yeh picture meri shop profile par laga do.";
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, uploadedImageUrl: imageUrl || undefined }),
      });
      const data = await res.json();
      setImageUrl("");
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply || data.error || "Error!", actions: data.actionsTaken },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "ai", text: "Server se rabta nahi ho saka." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-[9999] flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F2036] to-[#237BFF] px-4 py-3 text-sm font-bold text-white shadow-2xl hover:scale-105 transition"
        >
          <Sparkles className="h-4 w-4 text-[#FFD84D]" />
          AI Assistant
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-[9999] w-[350px] max-w-[92vw] rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between bg-[#0F2036] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#FFD84D]" />
              <span className="text-sm font-bold">SMK AI Copilot</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-300 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="h-80 overflow-y-auto p-3 space-y-3 bg-slate-50 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 ${
                    m.role === "user" ? "bg-[#237BFF] text-white" : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  {m.text}
                </div>
                {m.actions && m.actions.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {m.actions.map((a, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" /> {a}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> AI kaam kar raha hai...
              </div>
            )}
          </div>

          {imageUrl && (
            <div className="bg-blue-50 px-3 py-1 text-[11px] text-blue-700 flex justify-between items-center">
              <span>Picture attached ?</span>
              <button onClick={() => setImageUrl("")} className="underline">Remove</button>
            </div>
          )}

          <div className="flex items-center gap-2 border-t border-slate-200 p-2 bg-white">
            <label className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Upload Photo">
              <ImagePlus className="h-4 w-4" />
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="AI ko hukum dein..."
              className="flex-1 text-xs outline-none px-2 py-1.5"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="rounded-lg bg-[#237BFF] p-2 text-white hover:bg-blue-600 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}