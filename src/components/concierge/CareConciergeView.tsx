"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { AppScreenRoute } from "../../data/screensRegistry";
import { Button } from "../ui/Button";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Mail,
  MessageCircleHeart,
  MessageSquare,
  Phone,
  Search,
  Send,
  X,
} from "lucide-react";

const QUICK_PROMPTS = [
  "Verify quote QT-AFRH-0891",
  "Co-borrower & EMI options",
  "Book AFRH clinic consultation",
] as const;

export function CareConciergeView({
  screen,
  backHref,
  primaryCtaLabel,
  primaryCtaHref,
}: {
  screen?: AppScreenRoute;
  backHref: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
}) {
  const [tab, setTab] = useState<"chat" | "desk">("desk");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedContact, setCopiedContact] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([
    {
      sender: "Vestitude Concierge",
      text: "Hello Adaeze! Your itemised quote (₦3,450,000) from Lagos Fertility Centre is verified. How can I help today?",
      time: "9:38 AM",
    },
  ]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    setHistory((prev) => [
      ...prev,
      { sender: "You", text: trimmed, time: "9:41 AM" },
      {
        sender: "Vestitude Concierge",
        text: "Thank you, Adaeze. A patient coordinator is reviewing your dossier (HOPE-2026-00142) right now.",
        time: "9:41 AM",
      },
    ]);
    setMessage("");
    setTab("chat");
  };

  const handleCopy = (label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value);
    }
    setCopiedContact(label);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  const deskRows = useMemo(
    () => [
      {
        key: "about",
        title: "About ProjectHope",
        subtitle: "Purpose-bound fertility financing",
        icon: <BookOpen className="w-4 h-4 text-neutral-600" />,
        href: "/home/stepper/",
      },
      {
        key: "faq",
        title: "Eligibility & Quote FAQs",
        subtitle: "60-day quote validity & criteria",
        icon: <HelpCircle className="w-4 h-4 text-neutral-600" />,
        href: "/eligibility-check/",
      },
      {
        key: "write",
        title: "Write to the chat",
        subtitle: undefined,
        icon: <MessageSquare className="w-4 h-4 text-neutral-600" />,
        onClick: () => setTab("chat"),
      },
      {
        key: "specialist",
        title: "Care Concierge",
        subtitle: "Chat with a specialist · < 5 mins",
        icon: <MessageCircleHeart className="w-4 h-4 text-neutral-600" />,
        onClick: () => setTab("chat"),
      },
      {
        key: "hotline",
        title: "Call Patient Hotline",
        subtitle:
          copiedContact === "hotline"
            ? "Copied +234 (0) 800 PROJECT HOPE ✓"
            : "+234 (0) 800 PROJECT HOPE (Sample)",
        icon: <Phone className="w-4 h-4 text-neutral-600" />,
        onClick: () => handleCopy("hotline", "+234 800 7765328"),
      },
      {
        key: "email",
        title: "Confidential Email",
        subtitle:
          copiedContact === "email"
            ? "Copied projecthope@vestitudepartnersltd.com ✓"
            : "projecthope@vestitudepartnersltd.com",
        icon: <Mail className="w-4 h-4 text-neutral-600" />,
        onClick: () =>
          handleCopy("email", "projecthope@vestitudepartnersltd.com"),
      },
    ],
    [copiedContact]
  );

  const filteredDeskRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return deskRows;
    return deskRows.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.subtitle && r.subtitle.toLowerCase().includes(q))
    );
  }, [deskRows, searchQuery]);

  return (
    <MobileFrameShell screen={screen} hideTopBar splashFade>
      <div className="flex-1 flex flex-col w-full bg-neutral-0">
        {/* Top Full-Bleed Gradient Header Behind Status Bar */}
        <div
          className="pt-13 px-5 pb-8 text-neutral-0 shrink-0"
          style={{
            background:
              "linear-gradient(135deg, var(--navy-900) 0%, var(--navy-800) 58%, var(--teal-500) 100%)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 -ml-2">
              <Link
                href={backHref}
                aria-label="Go back"
                className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-0 hover:bg-neutral-0/15 transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <div className="min-w-0">
                <h1 className="text-[20px] font-bold tracking-tight leading-tight text-neutral-0 truncate">
                  Care Concierge
                </h1>
                <p className="text-[11px] text-teal-200 font-medium truncate">
                  Adaeze Okafor · HOPE-2026-00142
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? "Close search" : "Search support topics"}
              className="w-9 h-9 rounded-full bg-neutral-0 text-navy-900 shadow-sm flex items-center justify-center hover:bg-teal-50 transition-colors cursor-pointer shrink-0"
            >
              {searchOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </button>
          </div>

          {searchOpen && (
            <div className="mt-3">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search concierge help, hotline, FAQs..."
                className="w-full h-9 px-3.5 rounded-full bg-neutral-0 text-navy-900 placeholder:text-neutral-500 text-xs font-medium focus:outline-none shadow-sm"
              />
            </div>
          )}
        </div>

        {/* Overlapping White Rounded Support Sheet */}
        <div className="-mt-4 rounded-t-[28px] bg-neutral-0 flex-1 px-4 pt-4 pb-3 flex flex-col justify-between gap-3 relative z-10">
          <div className="space-y-3">
            {/* Two Side-by-Side Gradient Action Cards (Live Chat | Direct Desk) */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTab("chat")}
                className={[
                  "relative overflow-hidden rounded-2xl p-3.5 h-[88px] text-left flex flex-col justify-between transition-all cursor-pointer",
                  tab === "chat"
                    ? "ring-2 ring-teal-400 ring-offset-1 shadow-md"
                    : "opacity-90 hover:opacity-100",
                ].join(" ")}
                style={{
                  background:
                    "linear-gradient(145deg, var(--navy-700) 0%, var(--navy-900) 100%)",
                }}
              >
                <span className="text-[13px] font-bold text-neutral-0 leading-snug relative z-10">
                  Live Chat
                  <span className="block text-[10.5px] font-medium text-teal-200 mt-0.5">
                    Reply &lt; 5 mins
                  </span>
                </span>
                {/* Subtle Watermark Circle */}
                <span
                  className="w-14 h-14 rounded-full bg-neutral-0/12 -mb-5 -ml-2 flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <MessageCircleHeart className="w-5 h-5 text-neutral-0/65 mb-2 ml-1" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab("desk")}
                className={[
                  "relative overflow-hidden rounded-2xl p-3.5 h-[88px] text-left flex flex-col justify-between transition-all cursor-pointer",
                  tab === "desk"
                    ? "ring-2 ring-teal-400 ring-offset-1 shadow-md"
                    : "opacity-90 hover:opacity-100",
                ].join(" ")}
                style={{
                  background:
                    "linear-gradient(145deg, var(--teal-600) 0%, var(--navy-800) 100%)",
                }}
              >
                <span className="text-[13px] font-bold text-neutral-0 leading-snug relative z-10">
                  Direct Desk
                  <span className="block text-[10.5px] font-medium text-teal-100 mt-0.5">
                    Hotline &amp; Email
                  </span>
                </span>
                {/* Subtle Watermark Tile */}
                <span
                  className="w-14 h-12 rounded-xl bg-neutral-0/12 -mb-4 -ml-1 flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <Mail className="w-5 h-5 text-neutral-0/65 mb-1.5" />
                </span>
              </button>
            </div>

            {/* Tab Content: Direct Desk vs Live Chat */}
            {tab === "desk" ? (
              <div className="space-y-1">
                {filteredDeskRows.map((row) => {
                  const content = (
                    <div className="py-2 px-1 flex items-center justify-between gap-3 rounded-xl hover:bg-neutral-50 transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0">
                          {row.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-navy-900 leading-tight truncate">
                            {row.title}
                          </p>
                          {row.subtitle && (
                            <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                              {row.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      {copiedContact === row.key ? (
                        <Check className="w-4 h-4 text-success-600 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                      )}
                    </div>
                  );

                  if (row.href) {
                    return (
                      <Link key={row.key} href={row.href} className="block">
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={row.key}
                      type="button"
                      onClick={row.onClick}
                      className="w-full text-left cursor-pointer"
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5">
                {/* Quick Topic List Rows */}
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-navy-50 text-navy-900 text-[10.5px] font-semibold transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Live Chat Message Thread */}
                <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-3 space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                  {history.map((m, i) => (
                    <div
                      key={i}
                      className={[
                        "p-2.5 rounded-xl text-xs",
                        m.sender === "You"
                          ? "bg-navy-800 text-neutral-0 ml-6"
                          : "bg-neutral-0 border border-neutral-200/70 text-navy-900 mr-4 shadow-2xs",
                      ].join(" ")}
                    >
                      <p className="text-[10px] font-bold opacity-75">
                        {m.sender} · {m.time}
                      </p>
                      <p className="mt-0.5 leading-snug">{m.text}</p>
                    </div>
                  ))}
                </div>

                {/* Chat Input Row */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(message);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write to the chat..."
                    aria-label="Message Care Coordinator"
                    className="flex-1 h-10 px-3.5 rounded-xl border border-neutral-200 bg-neutral-50 text-xs font-medium text-navy-900 placeholder:text-neutral-500 focus:outline-none focus:border-navy-800"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-10 h-10 rounded-xl bg-navy-800 hover:bg-navy-900 text-neutral-0 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Clean Bottom Navigation Action */}
          <div className="pt-1">
            <Button
              variant="primary"
              size="md"
              fullWidth
              href={primaryCtaHref}
              trailingIcon={<ArrowRight className="w-4 h-4" />}
              className="bg-navy-800 hover:bg-navy-900"
            >
              {primaryCtaLabel}
            </Button>
          </div>
        </div>
      </div>
    </MobileFrameShell>
  );
}
