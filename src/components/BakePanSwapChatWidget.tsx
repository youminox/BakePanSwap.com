"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { detectUserAmazonRegion } from "@/lib/amazon";

const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/bakepanswap-chat";

const STORAGE_VISITOR_KEY = "bps_chat_visitor_v1";
const STORAGE_SESSION_KEY = "bps_chat_session_v1";
const STORAGE_MESSAGES_KEY = "bps_chat_messages_v1";

interface ChatProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  amazonUrl: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProducts?: ChatProductCard[];
  suggestedOptions?: string[];
}

const INITIAL_QUICK_OPTIONS = [
  "Convert 9-inch round to 9x13 rectangular",
  "Split 9-inch round into two 6-inch pans",
  "Aluminum vs. glass vs. silicone oven temp",
  "Best 9-inch anodized aluminum cake pan",
];

export default function BakePanSwapChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [visitorId, setVisitorId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem(STORAGE_VISITOR_KEY);
      if (!vid) {
        vid = `bps_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem(STORAGE_VISITOR_KEY, vid);
      }
      setVisitorId(vid);

      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) setSessionId(savedSession);

      const savedMsgs = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    fetch(`${CHAT_ENDPOINT}?mode=config`)
      .then((r) => r.json())
      .then((cfg) => {
        if (cfg.is_enabled === false) setIsEnabled(false);
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content:
              cfg.welcome_message ||
              "Hi! Tell me your recipe's original pan size (e.g. 9-inch round) and the pan you want to use—I will calculate the exact ingredient multiplier and oven adjustments.",
            suggestedOptions: INITIAL_QUICK_OPTIONS,
          },
        ]);
      })
      .catch(() => {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content:
              "Hi! Tell me your recipe's original pan size and the pan you want to use, and I will help you scale the ingredients accurately.",
            suggestedOptions: INITIAL_QUICK_OPTIONS,
          },
        ]);
      });
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    try {
      if (messages.length > 0) {
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages.slice(-20)));
      }
    } catch {
      // ignore
    }
  }, [messages]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          message: trimmed,
          visitor_id: visitorId || "anon",
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.pathname : "/",
          region: detectUserAmazonRegion(),
          history: nextHistory.slice(-8).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.session_id && data.session_id !== sessionId) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(STORAGE_SESSION_KEY, data.session_id);
        } catch {
          // ignore
        }
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: "assistant",
          content: data.reply || "Let me know the two pan sizes you are comparing!",
          recommendedProducts: data.recommended_products || [],
          suggestedOptions: data.suggested_options || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: "assistant",
          content: "Connection hiccup—please try again or use our Pan Swap Calculator above.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isEnabled) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#1e1612] px-4 py-3 text-sm font-bold text-white shadow-2xl ring-1 ring-white/15 transition hover:bg-[#c85a32]"
          aria-label="Open Baking Pan Assistant"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f3be6d] text-xs font-extrabold text-[#1e1612]">
            AI
          </span>
          <span>Ask Pan Assistant</span>
        </button>
      ) : (
        <div className="flex h-[500px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#d6c3b0] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#1e1612] px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-extrabold">BakePanSwap Assistant</p>
              <p className="text-[11px] text-[#f3be6d]">Online · Mini AI Model</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full px-2.5 py-1 text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#fcf8f3] p-4 text-sm">
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={`inline-block max-w-[88%] rounded-2xl px-3.5 py-2.5 text-left leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#c85a32] text-white"
                      : "border border-[#e5d8ca] bg-white text-[#1e1612]"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommendedProducts && m.recommendedProducts.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {m.recommendedProducts.map((p) => (
                      <a
                        key={p.id}
                        href={p.amazonUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="block rounded-xl border border-[#d6c3b0] bg-white p-2.5 text-left no-underline hover:border-[#c85a32]"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                          {p.badge}
                        </p>
                        <p className="text-xs font-bold text-[#1e1612]">{p.title}</p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#c85a32]">
                          Check on Amazon →
                        </p>
                      </a>
                    ))}
                  </div>
                )}

                {m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#d6c3b0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1e1612] hover:border-[#c85a32] hover:text-[#9e3f1d]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <p className="text-xs italic text-[#66584f]">Calculating pan geometry...</p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e5d8ca] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. 9 round to 8x8 square..."
              className="flex-1 rounded-xl border border-[#d6c3b0] px-3 py-2 text-xs text-[#1e1612] focus:border-[#c85a32] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-xl bg-[#c85a32] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
