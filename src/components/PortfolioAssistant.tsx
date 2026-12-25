"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { Icon } from "@/components/Icons";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

export function PortfolioAssistant() {
  const { locale } = useLanguage();
  const { ui } = getPortfolioContent(locale);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: ui.assistant.welcome,
      },
    ]);
  }, [ui.assistant.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuestion = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean, locale }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text:
            data.reply ||
            (locale === "en"
              ? "Please try asking again."
              : "Intenta formular tu consulta nuevamente."),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: ui.contact.networkError,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-gutter-sm">
      {open && (
        <aside
          aria-label={ui.assistant.title}
          className="w-[calc(100vw-2.5rem)] sm:w-96 max-h-[75vh] rounded-lg bg-surface-container-low border border-outline-variant shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <header className="px-gutter-md py-3 bg-surface-container border-b border-outline-variant flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon name="terminal" className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md text-on-surface truncate">
                  {ui.assistant.title}
                </span>
                <span className="font-label text-label-sm text-secondary truncate">
                  {ui.assistant.subtitle}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="w-8 h-8 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface flex items-center justify-center shrink-0"
            >
              <Icon name="close" className="w-4 h-4" />
            </button>
          </header>

          {/* Mensajes */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm min-h-[220px] max-h-[340px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`px-3 py-2.5 rounded-md font-body text-body-sm leading-relaxed max-w-[90%] ${
                  msg.role === "user"
                    ? "ml-auto bg-primary-container text-on-primary-container font-medium"
                    : "mr-auto bg-surface-container border border-outline-variant text-on-surface"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="mr-auto px-3 py-2 rounded-md bg-surface-container border border-outline-variant font-label text-label-sm text-secondary">
                ...
              </div>
            )}
          </div>

          {/* Prompts rápidos */}
          <div className="px-gutter-md py-2 border-t border-outline-variant bg-surface-container-lowest/60 flex flex-wrap gap-1.5">
            {ui.assistant.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendQuestion(prompt)}
                className="px-2.5 py-1 rounded-sm bg-surface-container border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary font-label text-label-sm text-left transition-colors duration-state-change ease-state-change"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-gutter-sm border-t border-outline-variant bg-surface-container flex items-center gap-gutter-xs"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ui.assistant.placeholder}
              maxLength={400}
              className="flex-1 min-w-0 px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={ui.assistant.send}
              className="inline-flex items-center justify-center px-3 py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary transition-colors duration-state-change ease-state-change disabled:opacity-40"
            >
              <Icon name="send" className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}

      {/* Botón lanzador flotante */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-surface-container-high border border-primary/50 hover:border-primary text-on-surface shadow-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span
          className="w-2 h-2 rounded-full bg-secondary"
          aria-hidden="true"
        />
        <span className="font-body text-label-lg font-medium">
          {ui.assistant.launcherLabel}
        </span>
      </button>
    </div>
  );
}
