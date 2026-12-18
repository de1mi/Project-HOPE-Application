"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MobileFrameShell } from "../shell/MobileFrameShell";
import { getScreenByRoute } from "../../data/screensRegistry";
import { VestitudeLockup } from "../brand/VestitudeTrustMarks";
import {
  AccentTheme,
  useThemeAccent,
} from "../../context/ThemeAccentContext";
import {
  LINKED_PARTNER_ROLES,
  LinkedPartnerRole,
  useLinkedPartners,
} from "../../context/LinkedPartnersContext";
import {
  Baby,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Gift,
  Heart,
  Lock,
  MapPin,
  MessageCircle,
  PartyPopper,
  Pause,
  Play,
  Plus,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserPlus,
  Users,
  Video,
  X,
} from "lucide-react";

type CircleTab = "announce" | "watchers" | "partners" | "community";

const THEME_STYLES: Record<
  AccentTheme,
  {
    label: string;
    primary: string;
    soft: string;
    border: string;
    text: string;
    cardGradient: string;
  }
> = {
  pink: {
    label: "Blush Pink",
    primary: "var(--accent-pink)",
    soft: "var(--accent-pink-soft)",
    border: "var(--accent-pink-border)",
    text: "var(--accent-pink-text)",
    cardGradient:
      "linear-gradient(145deg, var(--accent-pink-soft) 0%, var(--neutral-0) 58%, var(--accent-pink-border) 100%)",
  },
  blue: {
    label: "Sky Blue",
    primary: "var(--accent-blue)",
    soft: "var(--accent-blue-soft)",
    border: "var(--accent-blue-border)",
    text: "var(--accent-blue-text)",
    cardGradient:
      "linear-gradient(145deg, var(--accent-blue-soft) 0%, var(--neutral-0) 58%, var(--accent-blue-border) 100%)",
  },
  teal: {
    label: "Neutral Teal",
    primary: "var(--accent-teal)",
    soft: "var(--accent-teal-soft)",
    border: "var(--accent-teal-border)",
    text: "var(--accent-teal-text)",
    cardGradient:
      "linear-gradient(145deg, var(--accent-teal-soft) 0%, var(--neutral-0) 58%, var(--accent-teal-border) 100%)",
  },
};

const MILESTONE_PRESETS = [
  "Week 12 · First Trimester Glow",
  "Week 14 · Size of a Lemon",
  "Week 20 · Halfway to Meeting You",
] as const;

interface WellWishPost {
  id: string;
  author: string;
  role: string;
  time: string;
  message: string;
  prayers: number;
  hearts: number;
  reacted?: boolean;
}

const INITIAL_WELL_WISHES: WellWishPost[] = [
  {
    id: "ww-1",
    author: "Tunde Okafor",
    role: "Spouse",
    time: "2h ago",
    message:
      "So grateful for every milestone we've reached together. Counting down the weeks with full hearts!",
    prayers: 6,
    hearts: 9,
  },
  {
    id: "ww-2",
    author: "Folake Adeyemi",
    role: "Womb Watcher",
    time: "Yesterday",
    message:
      "Praying for steady strength, peace, and a joyful scan next week. Always cheering for you both!",
    prayers: 8,
    hearts: 5,
  },
  {
    id: "ww-3",
    author: "Chidinma Nwosu",
    role: "Well Wisher",
    time: "3 days ago",
    message:
      "Sending so much love and warm hugs to Baby Okafor and Mummy. Rest well this week!",
    prayers: 4,
    hearts: 7,
  },
];

interface CarePartner {
  id: string;
  name: string;
  role: string;
  credential: string;
  availability: string;
  bio: string;
  assigned?: boolean;
}

const CARE_PARTNERS: CarePartner[] = [
  {
    id: "cp-1",
    name: "Dr. Kemi Adeola",
    role: "Fertility Specialist",
    credential: "AFRH Accredited · Lagos IVF Centre",
    availability: "Assigned Lead Clinician",
    bio: "Board-certified reproductive endocrinologist overseeing your stimulation, transfer, and early prenatal scans.",
    assigned: true,
  },
  {
    id: "cp-2",
    name: "Amina Bello, RD",
    role: "Maternal Nutritionist",
    credential: "Registered Prenatal Dietitian",
    availability: "Next slot: Thu · 11:00 AM",
    bio: "Tailors culturally familiar Nigerian meal plans rich in folate, iron, and balanced prenatal micronutrients.",
  },
  {
    id: "cp-3",
    name: "Dr. Seyi Ogunleye",
    role: "Emotional Wellness Counselor",
    credential: "Perinatal & Couples Psychologist",
    availability: "Next slot: Fri · 4:00 PM",
    bio: "Provides calm, confidential emotional support for mothers and supporting partners throughout fertility care.",
  },
  {
    id: "cp-4",
    name: "Grace Eze, IBCLC",
    role: "Lactation Consultant",
    credential: "Certified Newborn & Postpartum Nurse",
    availability: "Next slot: Mon · 10:30 AM",
    bio: "Prepares expectant parents for newborn feeding, latching confidence, and gentle fourth-trimester recovery.",
  },
  {
    id: "cp-5",
    name: "Toluwani Martins",
    role: "Dedicated Vestitude Care Concierge",
    credential: "Vestitude Partners Patient Desk",
    availability: "Online now · 24/7 Support",
    bio: "Coordinates clinic check-ins, pharmacy reminders, and partner questions so your family stays stress-free.",
    assigned: true,
  },
];

const SUPPORT_CIRCLES = [
  {
    id: "sc-1",
    name: "Two-Week Wait Support",
    members: 412,
    tag: "Moderated · Warm & Calm",
    summary: "Daily encouragement and calm check-ins during the two-week wait.",
  },
  {
    id: "sc-2",
    name: "First-Time IVF Moms",
    members: 685,
    tag: "Moderated · Peer Circle",
    summary: "Shared tips, questions, and celebrations for first-time IVF mothers.",
  },
  {
    id: "sc-3",
    name: "Partners & Dads Corner",
    members: 298,
    tag: "Moderated · Supporting Partners",
    summary: "Practical ways husbands and co-financiers support care and milestones.",
  },
];

type RsvpStatus = "Attending" | "Invited" | "Pending";

interface ShowerGuest {
  id: string;
  name: string;
  rsvp: RsvpStatus;
}

interface RegistryItem {
  id: string;
  name: string;
  category: string;
  status: "Needed" | "Reserved";
  pledgedBy?: string;
}

export function HopeCircleView() {
  const screen = getScreenByRoute("/circle/");
  const { activeTheme } = useThemeAccent();
  const { partners, addPartner, viewer } = useLinkedPartners();

  const [activeTab, setActiveTab] = useState<CircleTab>("announce");

  // Sub-tab A: Announce Pregnancy Studio state
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoSeconds, setVideoSeconds] = useState(0);
  const VIDEO_TOTAL = 38;
  const [cardTheme, setCardTheme] = useState<AccentTheme>(activeTheme);
  const [milestone, setMilestone] = useState<string>(MILESTONE_PRESETS[0]);
  const [announcementMsg, setAnnouncementMsg] = useState(
    "A new beginning is on the way! Thank you for walking with us in faith and love."
  );
  const [shareCopied, setShareCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Sync studio card default when global theme changes initially
  useEffect(() => {
    setCardTheme(activeTheme);
  }, [activeTheme]);

  // Video playback timer
  useEffect(() => {
    if (!videoPlaying) return;
    const timer = window.setInterval(() => {
      setVideoSeconds((prev) => {
        if (prev >= VIDEO_TOTAL) {
          setVideoPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [videoPlaying]);

  // Sub-tab B: Womb Watchers private feed state
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteContact, setInviteContact] = useState("");
  const [inviteRole, setInviteRole] =
    useState<LinkedPartnerRole>("Womb Watcher");
  const [wishes, setWishes] = useState<WellWishPost[]>(INITIAL_WELL_WISHES);
  const [newWish, setNewWish] = useState("");

  // Sub-tab C: Care Partners Directory state
  const [expandedPartnerId, setExpandedPartnerId] = useState<string | null>(
    null
  );
  const [bookedPartnerIds, setBookedPartnerIds] = useState<string[]>([]);
  const [messagedPartnerId, setMessagedPartnerId] = useState<string | null>(
    null
  );

  // Sub-tab D: Support Community & Baby Shower Planner state
  const [joinedCircles, setJoinedCircles] = useState<string[]>(["sc-1"]);
  const [eventName, setEventName] = useState("Baby Okafor Celebration");
  const [eventDate, setEventDate] = useState("2026-08-15");
  const [eventTime, setEventTime] = useState("2:00 PM WAT");
  const [eventVenue, setEventVenue] = useState(
    "Victoria Island Garden Lounge / Zoom Link"
  );
  const [showerTheme, setShowerTheme] = useState<AccentTheme>(activeTheme);
  const [showerLinkCopied, setShowerLinkCopied] = useState(false);
  const [guests, setGuests] = useState<ShowerGuest[]>([
    { id: "g-1", name: "Folake Adeyemi", rsvp: "Attending" },
    { id: "g-2", name: "Chidinma Nwosu", rsvp: "Attending" },
    { id: "g-3", name: "Emeka Okafor", rsvp: "Invited" },
    { id: "g-4", name: "Bola & Wale Ade", rsvp: "Pending" },
  ]);
  const [newGuestName, setNewGuestName] = useState("");
  const [registry, setRegistry] = useState<RegistryItem[]>([
    {
      id: "r-1",
      name: "Convertible Wooden Baby Crib",
      category: "Nursery",
      status: "Reserved",
      pledgedBy: "Folake A.",
    },
    {
      id: "r-2",
      name: "Infant Car Seat & Stroller Travel System",
      category: "Travel",
      status: "Needed",
    },
    {
      id: "r-3",
      name: "Organic Cotton Newborn Layette Set",
      category: "Clothing",
      status: "Needed",
    },
    {
      id: "r-4",
      name: "Digital Baby Monitor with Night Vision",
      category: "Safety",
      status: "Reserved",
      pledgedBy: "Chidinma N.",
    },
  ]);
  const [newGiftName, setNewGiftName] = useState("");

  const activeStudioPalette = THEME_STYLES[cardTheme];
  const activeShowerPalette = THEME_STYLES[showerTheme];

  const handleCopyShareLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(
        "https://projecthope.vestitude.ng/announce/okafor-hope-2026"
      );
    }
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleDownloadCard = () => {
    const colorMap: Record<AccentTheme, { bg: string; accent: string }> = {
      pink: { bg: "#FDF1F4", accent: "#D95D78" },
      blue: { bg: "#EEF5FD", accent: "#1D63B8" },
      teal: { bg: "#EDF8F8", accent: "#0E6B74" },
    };
    const c = colorMap[cardTheme];
    const safeMsg = announcementMsg
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .slice(0, 120);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
      <rect width="800" height="1000" rx="48" fill="${c.bg}"/>
      <rect x="36" y="36" width="728" height="928" rx="36" fill="#FFFFFF" stroke="${c.accent}" stroke-width="4"/>
      <text x="400" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#081161">PROJECT HOPE · NEW BEGINNINGS</text>
      <circle cx="400" cy="360" r="145" fill="${c.bg}" stroke="${c.accent}" stroke-width="5"/>
      <text x="400" y="352" text-anchor="middle" font-family="Georgia,serif" font-size="40" font-weight="bold" fill="${c.accent}">Baby Okafor</text>
      <text x="400" y="405" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#081161">${milestone}</text>
      <text x="400" y="610" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#081161">Adaeze &amp; Tunde Okafor</text>
      <text x="400" y="680" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#424447">${safeMsg}</text>
      <text x="400" y="900" text-anchor="middle" font-family="sans-serif" font-size="18" fill="${c.accent}">Celebrated with Project HOPE · by Vestitude Partners</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `projecthope-announcement-${cardTheme}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  const handleInviteWatcher = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteName.trim().length < 2 || inviteContact.trim().length < 5) return;
    addPartner({
      fullName: inviteName.trim(),
      phone: inviteContact.trim(),
      role: inviteRole,
    });
    setInviteName("");
    setInviteContact("");
    setInviteRole("Womb Watcher");
    setInviteOpen(false);
  };

  const handlePostWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWish.trim().length < 2) return;
    const authorName =
      viewer.type === "linked_partner" ? viewer.fullName : "Adaeze Okafor";
    const authorRole =
      viewer.type === "linked_partner" ? viewer.role : "Primary Enrollee";
    setWishes((prev) => [
      {
        id: `ww-${Date.now()}`,
        author: authorName,
        role: authorRole,
        time: "Just now",
        message: newWish.trim(),
        prayers: 1,
        hearts: 1,
        reacted: true,
      },
      ...prev,
    ]);
    setNewWish("");
  };

  const toggleWishReact = (id: string) => {
    setWishes((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              reacted: !w.reacted,
              hearts: w.reacted ? w.hearts - 1 : w.hearts + 1,
            }
          : w
      )
    );
  };

  const toggleCircleJoin = (id: string) => {
    setJoinedCircles((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const cycleGuestRsvp = (id: string) => {
    const order: RsvpStatus[] = ["Invited", "Attending", "Pending"];
    setGuests((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const next = order[(order.indexOf(g.rsvp) + 1) % order.length];
        return { ...g, rsvp: next };
      })
    );
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGuestName.trim().length < 2) return;
    setGuests((prev) => [
      ...prev,
      { id: `g-${Date.now()}`, name: newGuestName.trim(), rsvp: "Invited" },
    ]);
    setNewGuestName("");
  };

  const toggleRegistryItem = (id: string) => {
    setRegistry((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Needed" ? "Reserved" : "Needed",
              pledgedBy:
                item.status === "Needed"
                  ? viewer.type === "linked_partner"
                    ? viewer.fullName
                    : "Reserved by Guest"
                  : undefined,
            }
          : item
      )
    );
  };

  const handleAddGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGiftName.trim().length < 2) return;
    setRegistry((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        name: newGiftName.trim(),
        category: "Wishlist",
        status: "Needed",
      },
    ]);
    setNewGiftName("");
  };

  return (
    <MobileFrameShell screen={screen} hideTopBar>
      <div className="space-y-3.5 pb-3">
        {/* Uplifting Celebratory Header with Subtly Anchored Vestitude Badge */}
        <div
          className="rounded-3xl p-4 border shadow-xs relative overflow-hidden"
          style={{
            backgroundColor: "var(--accent-soft)",
            borderColor: "var(--accent-border)",
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span
                className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest"
                style={{ color: "var(--accent-text)" }}
              >
                <Sparkles className="w-3 h-3" />
                <span>Celebratory Wing</span>
              </span>
              <h1 className="font-display text-[22px] leading-tight font-semibold text-navy-900 mt-0.5">
                HOPE Circle
              </h1>
              <p className="text-[11px] text-neutral-600 mt-0.5">
                Announce milestones, share privately, and plan joyful moments.
              </p>
            </div>
            <VestitudeLockup
              variant="compact"
              tone="light"
              showHopeMark={false}
              className="shrink-0"
            />
          </div>

          {/* 4 Clean Sub-Tabs */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-neutral-0/85 border border-neutral-200/70 mt-3.5">
            {(
              [
                { id: "announce", label: "Announce", icon: <Share2 className="w-3 h-3" /> },
                { id: "watchers", label: "Watchers", icon: <Heart className="w-3 h-3" /> },
                { id: "partners", label: "Partners", icon: <Stethoscope className="w-3 h-3" /> },
                { id: "community", label: "Shower", icon: <PartyPopper className="w-3 h-3" /> },
              ] as { id: CircleTab; label: string; icon: React.ReactNode }[]
            ).map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-view-only-allow="true"
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    "py-1.5 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer",
                    isSelected
                      ? "text-neutral-0 shadow-xs"
                      : "text-neutral-600 hover:text-navy-900",
                  ].join(" ")}
                  style={
                    isSelected
                      ? { backgroundColor: "var(--accent-primary)" }
                      : undefined
                  }
                >
                  {tab.icon}
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================= */}
        {/* SUB-TAB A: ANNOUNCE PREGNANCY STUDIO                              */}
        {/* ================================================================= */}
        {activeTab === "announce" && (
          <div className="space-y-3.5">
            {/* Top Explainer Card: 30-45s Vertical How-To Video Placeholder */}
            <div className="rounded-2xl bg-navy-900 text-neutral-0 p-3.5 shadow-md overflow-hidden">
              <div className="flex items-start gap-3">
                {/* Vertical 9:16 Video Frame Placeholder */}
                <div
                  className="w-[88px] h-[138px] rounded-2xl relative overflow-hidden shrink-0 flex flex-col items-center justify-center border border-neutral-0/20"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--navy-800) 0%, var(--accent-primary) 100%)",
                  }}
                >
                  <button
                    type="button"
                    data-view-only-allow="true"
                    onClick={() => setVideoPlaying((v) => !v)}
                    aria-label={
                      videoPlaying
                        ? "Pause explainer video"
                        : "Play explainer video"
                    }
                    className="w-10 h-10 rounded-full bg-neutral-0/95 text-navy-900 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    {videoPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                  <span className="mt-2 px-2 py-0.5 rounded-full bg-navy-950/60 text-[9px] font-bold tracking-wide tabular-nums">
                    0:{String(videoSeconds).padStart(2, "0")} / 0:{VIDEO_TOTAL}
                  </span>
                  <div className="absolute inset-x-2 bottom-2 h-1 rounded-full bg-neutral-0/25 overflow-hidden">
                    <div
                      className="h-full bg-neutral-0 transition-all duration-300"
                      style={{ width: `${(videoSeconds / VIDEO_TOTAL) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-1.5 py-0.5">
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-teal-300">
                    <Video className="w-3 h-3" />
                    <span>38-Sec Vertical Guide</span>
                  </span>
                  <h2 className="text-[13.5px] font-bold leading-snug text-neutral-0">
                    How to announce your pregnancy with Project HOPE
                  </h2>
                  <p className="text-[10.5px] text-navy-200 leading-relaxed">
                    {videoPlaying
                      ? "“Pick a blush pink, sky blue, or neutral card, add a warm note, and share privately with loved ones…”"
                      : "Quick walkthrough on creating a private digital ultrasound reveal card for family & Womb Watchers."}
                  </p>
                  <button
                    type="button"
                    data-view-only-allow="true"
                    onClick={() => setVideoPlaying((v) => !v)}
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold text-teal-300 hover:underline cursor-pointer pt-0.5"
                  >
                    {videoPlaying ? "Pause guide" : "Watch 38s explainer"}
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Announcement Card Generator */}
            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-xs p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-extrabold text-navy-900">
                  Announcement Card Studio
                </h3>
                <span className="text-[10px] font-semibold text-neutral-500">
                  Live Preview
                </span>
              </div>

              {/* Template Theme Picker (Pink / Blue / Neutral) */}
              <div className="grid grid-cols-3 gap-1.5">
                {(["pink", "blue", "teal"] as AccentTheme[]).map((t) => {
                  const style = THEME_STYLES[t];
                  const active = cardTheme === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setCardTheme(t)}
                      className={[
                        "py-1.5 px-2 rounded-xl border text-[10.5px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer",
                        active
                          ? "bg-navy-900 text-neutral-0 border-navy-900"
                          : "bg-neutral-50 text-navy-900 border-neutral-200",
                      ].join(" ")}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: style.primary }}
                      />
                      <span>{style.label.split(" ")[1]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Milestone Selector & Custom Message */}
              <div className="space-y-2">
                <select
                  value={milestone}
                  onChange={(e) => setMilestone(e.target.value)}
                  aria-label="Select milestone"
                  className="w-full rounded-xl bg-neutral-50 border border-neutral-200 px-3 py-2 text-[11.5px] font-semibold text-navy-900 focus:outline-none"
                >
                  {MILESTONE_PRESETS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={announcementMsg}
                  onChange={(e) => setAnnouncementMsg(e.target.value)}
                  placeholder="Write your announcement message..."
                  className="w-full rounded-xl bg-neutral-50 border border-neutral-200 px-3 py-2 text-[11.5px] text-navy-900 placeholder:text-neutral-400 focus:outline-none resize-none"
                />
              </div>

              {/* Digital Ultrasound / Milestone Reveal Card Preview */}
              <div
                className="rounded-2xl p-4 border-2 text-center space-y-2.5 relative overflow-hidden"
                style={{
                  background: activeStudioPalette.cardGradient,
                  borderColor: activeStudioPalette.border,
                }}
              >
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider bg-neutral-0/90 border"
                  style={{
                    color: activeStudioPalette.text,
                    borderColor: activeStudioPalette.border,
                  }}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>{milestone}</span>
                </span>

                {/* Stylized Ultrasound / Heartbeat Medallion */}
                <div
                  className="w-20 h-20 rounded-full mx-auto bg-neutral-0/95 border-2 flex flex-col items-center justify-center shadow-xs"
                  style={{ borderColor: activeStudioPalette.primary }}
                >
                  <Baby
                    className="w-8 h-8"
                    style={{ color: activeStudioPalette.primary }}
                  />
                  <span className="text-[8px] font-extrabold uppercase tracking-widest text-navy-900 mt-0.5">
                    Ultrasound
                  </span>
                </div>

                <div>
                  <p className="font-display text-[17px] font-semibold text-navy-900 leading-tight">
                    Baby Okafor Is Coming!
                  </p>
                  <p className="text-[11px] text-neutral-700 leading-relaxed mt-1 px-1">
                    “{announcementMsg}”
                  </p>
                </div>

                <p
                  className="text-[9.5px] font-bold uppercase tracking-widest pt-1"
                  style={{ color: activeStudioPalette.text }}
                >
                  Adaeze &amp; Tunde · Project HOPE by Vestitude
                </p>
              </div>

              {/* Share & Download Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-view-only-allow="true"
                  onClick={handleCopyShareLink}
                  className="py-2.5 px-3 rounded-xl text-[11px] font-bold text-neutral-0 flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-opacity hover:opacity-95"
                  style={{ backgroundColor: activeStudioPalette.primary }}
                >
                  {shareCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Share Link</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  data-view-only-allow="true"
                  onClick={handleDownloadCard}
                  className="py-2.5 px-3 rounded-xl bg-navy-900 text-neutral-0 text-[11px] font-bold flex items-center justify-center gap-1.5 hover:bg-navy-800 cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-300" />
                      <span>Card Saved!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Card</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB B: WOMB WATCHERS (PRIVATE INNER CIRCLE FEED)              */}
        {/* ================================================================= */}
        {activeTab === "watchers" && (
          <div className="space-y-3.5">
            {/* Weekly Baby-Size / Milestone Progress Card */}
            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-xs p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                    color: "var(--accent-text)",
                  }}
                >
                  <Lock className="w-2.5 h-2.5" />
                  <span>Private Inner Circle · {partners.length} Invited</span>
                </span>
                <span className="text-[10.5px] font-extrabold text-navy-900 tabular-nums">
                  Week 14 of 40
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <Baby className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-extrabold text-navy-900 leading-tight">
                    Baby is the size of a Lemon
                  </p>
                  <p className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
                    Tiny facial expressions &amp; steady heartbeat confirmed at your AFRH scan.
                  </p>
                </div>
              </div>

              {/* Dynamic Accent Progress Bar */}
              <div className="space-y-1">
                <div className="h-2 w-full rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: "35%",
                      backgroundColor: "var(--accent-primary)",
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[9.5px] font-semibold text-neutral-500">
                  <span>Trimester 2 Started</span>
                  <span>35% Complete</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setInviteOpen(true)}
                  className="flex-1 py-2 px-3 rounded-xl text-[11px] font-bold text-neutral-0 flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Add Womb Watcher</span>
                </button>
                <Link
                  href="/profile/partner/"
                  className="py-2 px-3 rounded-xl bg-navy-50 text-navy-900 border border-navy-200/80 text-[11px] font-bold hover:bg-navy-100 whitespace-nowrap"
                >
                  Manage Access
                </Link>
              </div>
            </div>

            {/* Invite Womb Watcher Modal / Inline Sheet */}
            {inviteOpen && (
              <form
                onSubmit={handleInviteWatcher}
                className="rounded-2xl bg-neutral-0 border-2 p-3.5 shadow-md space-y-2.5"
                style={{ borderColor: "var(--accent-border)" }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-extrabold text-navy-900">
                    Invite to Private Inner Circle
                  </p>
                  <button
                    type="button"
                    onClick={() => setInviteOpen(false)}
                    className="w-6 h-6 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center cursor-pointer"
                    aria-label="Close invite form"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Full name (e.g. Aunty Bimbo)"
                  className="w-full rounded-xl bg-neutral-50 border border-neutral-200 px-3 py-2 text-[12px] text-navy-900 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={inviteRole}
                    onChange={(e) =>
                      setInviteRole(e.target.value as LinkedPartnerRole)
                    }
                    className="rounded-xl bg-neutral-50 border border-neutral-200 px-2.5 py-2 text-[11.5px] font-semibold text-navy-900 focus:outline-none"
                  >
                    {LINKED_PARTNER_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={inviteContact}
                    onChange={(e) => setInviteContact(e.target.value)}
                    placeholder="Phone or email"
                    className="rounded-xl bg-neutral-50 border border-neutral-200 px-2.5 py-2 text-[11.5px] text-navy-900 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-navy-900 text-neutral-0 text-[11.5px] font-bold hover:bg-navy-800 cursor-pointer"
                >
                  Send Private View-Only Invite
                </button>
              </form>
            )}

            {/* Leave a Prayer / Well-Wish Composer */}
            <form
              onSubmit={handlePostWish}
              className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-2.5 flex items-center gap-2 shadow-2xs"
            >
              <input
                type="text"
                value={newWish}
                onChange={(e) => setNewWish(e.target.value)}
                placeholder="Leave a prayer or warm encouragement..."
                className="flex-1 bg-transparent text-[11.5px] text-navy-900 placeholder:text-neutral-400 px-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl text-neutral-0 flex items-center justify-center shrink-0 cursor-pointer"
                style={{ backgroundColor: "var(--accent-primary)" }}
                aria-label="Post well wish"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Prayers & Well-Wishes Feed */}
            <div className="space-y-2.5">
              {wishes.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl bg-neutral-0 border border-neutral-200/75 p-3.5 space-y-2 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-navy-900 text-neutral-0 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {post.author
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-navy-900 truncate">
                          {post.author}
                        </p>
                        <p className="text-[9.5px] text-neutral-500">
                          {post.role} · {post.time}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-view-only-allow="true"
                      onClick={() => toggleWishReact(post.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border transition-colors cursor-pointer"
                      style={
                        post.reacted
                          ? {
                              backgroundColor: "var(--accent-soft)",
                              borderColor: "var(--accent-border)",
                              color: "var(--accent-text)",
                            }
                          : undefined
                      }
                    >
                      <Heart
                        className={`w-3 h-3 ${post.reacted ? "fill-current" : ""}`}
                      />
                      <span>{post.hearts}</span>
                    </button>
                  </div>
                  <p className="text-[11.5px] text-neutral-700 leading-relaxed">
                    {post.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB C: CARE PARTNERS DIRECTORY                                */}
        {/* ================================================================= */}
        {activeTab === "partners" && (
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-navy-50/90 border border-navy-200/70 px-3.5 py-2.5 flex items-center gap-2 text-[11px] text-navy-900">
              <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
              <span>
                Every Care Partner is <strong>vetted by Vestitude</strong> and
                aligned with your AFRH clinical care plan.
              </span>
            </div>

            {CARE_PARTNERS.map((pro) => {
              const isExpanded = expandedPartnerId === pro.id;
              const isBooked = bookedPartnerIds.includes(pro.id);
              const isMessaged = messagedPartnerId === pro.id;

              return (
                <div
                  key={pro.id}
                  className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-2xs p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p className="text-[13px] font-extrabold text-navy-900">
                          {pro.name}
                        </p>
                        {pro.assigned && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[9px] font-bold border"
                            style={{
                              backgroundColor: "var(--accent-soft)",
                              borderColor: "var(--accent-border)",
                              color: "var(--accent-text)",
                            }}
                          >
                            Assigned
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold text-teal-700 mt-0.5">
                        {pro.role}
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">
                        {pro.credential} · {pro.availability}
                      </p>
                    </div>
                  </div>

                  {isExpanded && (
                    <p className="text-[11px] text-neutral-700 bg-neutral-50 rounded-xl p-2.5 leading-relaxed border border-neutral-100">
                      {pro.bio}
                    </p>
                  )}

                  {isMessaged && (
                    <div className="rounded-xl bg-teal-50 border border-teal-200 px-3 py-2 flex items-center justify-between text-[10.5px] text-navy-900">
                      <span>Secure chat thread opened with {pro.name}.</span>
                      <Link
                        href="/home/concierge/"
                        className="font-bold text-teal-700 underline ml-2 shrink-0"
                      >
                        Open Chat
                      </Link>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      data-view-only-allow="true"
                      onClick={() =>
                        setMessagedPartnerId(isMessaged ? null : pro.id)
                      }
                      className="py-1.5 px-2 rounded-xl bg-neutral-50 border border-neutral-200 text-[10.5px] font-bold text-navy-900 hover:bg-neutral-100 inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>Message</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBookedPartnerIds((prev) =>
                          prev.includes(pro.id) ? prev : [...prev, pro.id]
                        )
                      }
                      className="py-1.5 px-2 rounded-xl text-[10.5px] font-bold text-neutral-0 inline-flex items-center justify-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: isBooked
                          ? "var(--success-600)"
                          : "var(--accent-primary)",
                      }}
                    >
                      {isBooked ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Booked</span>
                        </>
                      ) : (
                        <span>Book Session</span>
                      )}
                    </button>
                    <button
                      type="button"
                      data-view-only-allow="true"
                      onClick={() =>
                        setExpandedPartnerId(isExpanded ? null : pro.id)
                      }
                      className="py-1.5 px-2 rounded-xl bg-navy-50 border border-navy-200/70 text-[10.5px] font-bold text-navy-900 hover:bg-navy-100 cursor-pointer"
                    >
                      {isExpanded ? "Hide Info" : "View Profile"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ================================================================= */}
        {/* SUB-TAB D: SUPPORT COMMUNITY & BABY SHOWER PLANNER                */}
        {/* ================================================================= */}
        {activeTab === "community" && (
          <div className="space-y-4">
            {/* Part 1: Peer Support Circles */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-[13px] font-extrabold text-navy-900 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-teal-700" />
                  <span>Peer Support Circles</span>
                </h2>
                <span className="text-[10px] font-semibold text-neutral-500">
                  Moderated Rooms
                </span>
              </div>

              {SUPPORT_CIRCLES.map((circle) => {
                const joined = joinedCircles.includes(circle.id);
                return (
                  <div
                    key={circle.id}
                    className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-3 flex items-center justify-between gap-2.5 shadow-2xs"
                  >
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-navy-900 truncate">
                        {circle.name}
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">
                        {circle.members + (joined ? 1 : 0)} members ·{" "}
                        {circle.tag}
                      </p>
                      <p className="text-[10.5px] text-neutral-600 mt-1 leading-snug">
                        {circle.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-view-only-allow="true"
                      onClick={() => toggleCircleJoin(circle.id)}
                      className={[
                        "px-3 py-1.5 rounded-full text-[10.5px] font-bold whitespace-nowrap shrink-0 border transition-all cursor-pointer",
                        joined
                          ? "bg-navy-900 text-neutral-0 border-navy-900"
                          : "bg-neutral-50 text-navy-900 border-neutral-200 hover:border-navy-400",
                      ].join(" ")}
                    >
                      {joined ? "Joined ✓" : "Join Circle"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Part 2: In-App Baby Shower Planner */}
            <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-xs overflow-hidden">
              {/* Themed Shower Banner */}
              <div
                className="p-3.5 border-b space-y-2"
                style={{
                  backgroundColor: activeShowerPalette.soft,
                  borderColor: activeShowerPalette.border,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider"
                    style={{ color: activeShowerPalette.text }}
                  >
                    <PartyPopper className="w-3.5 h-3.5" />
                    <span>Baby Shower Planner</span>
                  </span>
                  <div className="flex items-center gap-1">
                    {(["pink", "blue", "teal"] as AccentTheme[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setShowerTheme(t)}
                        aria-label={`Set shower theme to ${t}`}
                        className={[
                          "w-5 h-5 rounded-full border-2 cursor-pointer transition-transform",
                          showerTheme === t
                            ? "scale-110 border-navy-900"
                            : "border-neutral-0",
                        ].join(" ")}
                        style={{ backgroundColor: THEME_STYLES[t].primary }}
                      />
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  aria-label="Baby shower event name"
                  className="w-full bg-neutral-0/85 rounded-xl px-3 py-1.5 font-display text-[15px] font-semibold text-navy-900 border border-neutral-200/70 focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-1.5">
                  <label className="flex items-center gap-1.5 bg-neutral-0/85 rounded-xl px-2.5 py-1.5 border border-neutral-200/70 text-[10.5px] text-navy-900">
                    <Calendar className="w-3 h-3 text-neutral-500 shrink-0" />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-transparent text-[10.5px] font-semibold focus:outline-none"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 bg-neutral-0/85 rounded-xl px-2.5 py-1.5 border border-neutral-200/70 text-[10.5px] text-navy-900">
                    <Clock className="w-3 h-3 text-neutral-500 shrink-0" />
                    <input
                      type="text"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full bg-transparent text-[10.5px] font-semibold focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-1.5 bg-neutral-0/85 rounded-xl px-2.5 py-1.5 border border-neutral-200/70 text-[10.5px] text-navy-900">
                  <MapPin className="w-3 h-3 text-neutral-500 shrink-0" />
                  <input
                    type="text"
                    value={eventVenue}
                    onChange={(e) => setEventVenue(e.target.value)}
                    placeholder="Venue or Virtual Link"
                    className="w-full bg-transparent text-[10.5px] font-medium focus:outline-none"
                  />
                </label>
              </div>

              {/* Guest List & RSVP Tracker */}
              <div className="p-3.5 space-y-2.5 border-b border-neutral-100">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-extrabold text-navy-900">
                    Guest List ({guests.length})
                  </p>
                  <button
                    type="button"
                    data-view-only-allow="true"
                    onClick={() => {
                      if (
                        typeof navigator !== "undefined" &&
                        navigator.clipboard
                      ) {
                        navigator.clipboard.writeText(
                          "https://projecthope.vestitude.ng/shower/okafor-2026"
                        );
                      }
                      setShowerLinkCopied(true);
                      setTimeout(() => setShowerLinkCopied(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold cursor-pointer"
                    style={{ color: activeShowerPalette.text }}
                  >
                    {showerLinkCopied ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Invite Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Invite Link</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1.5">
                  {guests.map((guest) => (
                    <div
                      key={guest.id}
                      className="flex items-center justify-between gap-2 py-1 px-2 rounded-xl bg-neutral-50"
                    >
                      <span className="text-[11.5px] font-semibold text-navy-900 truncate">
                        {guest.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleGuestRsvp(guest.id)}
                        className={[
                          "px-2 py-0.5 rounded-full text-[9.5px] font-bold border cursor-pointer shrink-0",
                          guest.rsvp === "Attending"
                            ? "bg-success-50 text-success-700 border-success-200"
                            : guest.rsvp === "Invited"
                            ? "bg-navy-50 text-navy-800 border-navy-200"
                            : "bg-warning-50 text-warning-700 border-warning-200",
                        ].join(" ")}
                        title="Tap to update RSVP status"
                      >
                        {guest.rsvp}
                      </button>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddGuest} className="flex gap-1.5 pt-0.5">
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Add guest name..."
                    className="flex-1 rounded-xl bg-neutral-50 border border-neutral-200 px-2.5 py-1.5 text-[11px] text-navy-900 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-navy-900 text-neutral-0 text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                </form>
              </div>

              {/* Baby Registry / Gift List */}
              <div className="p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-extrabold text-navy-900 flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-teal-700" />
                    <span>Baby Registry &amp; Gifts</span>
                  </p>
                  <span className="text-[10px] font-semibold text-neutral-500">
                    {registry.filter((r) => r.status === "Reserved").length}/
                    {registry.length} reserved
                  </span>
                </div>

                <div className="space-y-1.5">
                  {registry.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-xl border border-neutral-200/70 bg-neutral-0"
                    >
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-semibold text-navy-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-[9.5px] text-neutral-500">
                          {item.category}
                          {item.pledgedBy ? ` · Pledged by ${item.pledgedBy}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-view-only-allow="true"
                        onClick={() => toggleRegistryItem(item.id)}
                        className={[
                          "px-2.5 py-1 rounded-full text-[9.5px] font-bold border shrink-0 cursor-pointer",
                          item.status === "Reserved"
                            ? "bg-success-50 text-success-700 border-success-200"
                            : "bg-neutral-50 text-navy-900 border-neutral-300 hover:border-navy-600",
                        ].join(" ")}
                      >
                        {item.status === "Reserved" ? "Reserved ✓" : "Needed"}
                      </button>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddGift} className="flex gap-1.5 pt-0.5">
                  <input
                    type="text"
                    value={newGiftName}
                    onChange={(e) => setNewGiftName(e.target.value)}
                    placeholder="Add baby registry item..."
                    className="flex-1 rounded-xl bg-neutral-50 border border-neutral-200 px-2.5 py-1.5 text-[11px] text-navy-900 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl text-neutral-0 text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    style={{ backgroundColor: activeShowerPalette.primary }}
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileFrameShell>
  );
}
