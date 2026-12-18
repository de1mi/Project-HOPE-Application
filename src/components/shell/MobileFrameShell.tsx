"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  APP_SCREENS_REGISTRY,
  AppScreenRoute,
  HubId,
} from "../../data/screensRegistry";
import {
  BatteryCharging,
  Bell,
  Building2,
  ChevronLeft,
  Compass,
  CreditCard,
  Eye,
  HeartPulse,
  HelpCircle,
  Home,
  Landmark,
  QrCode,
  Signal,
  Sparkles,
  User,
  Wifi,
  X,
} from "lucide-react";
import { useLinkedPartners } from "../../context/LinkedPartnersContext";

const ROOT_HUB_ROUTES = new Set([
  "/home/",
  "/clinics/",
  "/financing/",
  "/care/",
  "/circle/",
  "/repayments/",
  "/profile/",
]);

const BOTTOM_TABS: {
  id: HubId;
  label: string;
  route: string;
  icon: React.ReactNode;
}[] = [
  { id: "home", label: "Home", route: "/home/", icon: <Home className="w-4 h-4" /> },
  {
    id: "clinics",
    label: "Clinics",
    route: "/clinics/",
    icon: <Building2 className="w-4 h-4" />,
  },
  {
    id: "financing",
    label: "Finance",
    route: "/financing/",
    icon: <Landmark className="w-4 h-4" />,
  },
  {
    id: "care",
    label: "Care",
    route: "/care/",
    icon: <HeartPulse className="w-4 h-4" />,
  },
  {
    id: "circle",
    label: "Circle",
    route: "/circle/",
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: "repayments",
    label: "Repay",
    route: "/repayments/",
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    id: "profile",
    label: "Profile",
    route: "/profile/",
    icon: <User className="w-4 h-4" />,
  },
];

export interface MobileFrameShellProps {
  screen?: AppScreenRoute;
  children: React.ReactNode;
  hideBottomTabs?: boolean;
  hideTopBar?: boolean;
  fullBleedDark?: boolean;
  splashFade?: boolean;
  cleanWhite?: boolean;
  customTitle?: string;
  stickyFooter?: React.ReactNode;
  stageBottomLeft?: React.ReactNode;
}

const PHONE_CANONICAL_WIDTH = 375;
const PHONE_CANONICAL_HEIGHT = 790;
const DESKTOP_STAGE_BREAKPOINT = 640;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function MobileFrameShell({
  screen,
  children,
  hideBottomTabs = false,
  hideTopBar = false,
  fullBleedDark = false,
  splashFade = false,
  cleanWhite = false,
  customTitle,
  stickyFooter,
  stageBottomLeft,
}: MobileFrameShellProps) {
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;

  const resolvedScreen =
    screen ??
    APP_SCREENS_REGISTRY.find((s) => s.route === normalizedPath) ??
    APP_SCREENS_REGISTRY[0];

  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [stageState, setStageState] = useState<{
    ready: boolean;
    isDesktop: boolean;
    scale: number;
  }>({
    ready: false,
    isDesktop: true,
    scale: 0.78,
  });

  useIsomorphicLayoutEffect(() => {
    const updateStageScale = () => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;

      if (vw < DESKTOP_STAGE_BREAKPOINT) {
        setStageState({ ready: true, isDesktop: false, scale: 1 });
        return;
      }

      // Lock the canonical 375x790 iPhone chassis and scale proportionally to fit ~86%
      // of the viewport height so the full mobile screen stays framed consistently
      // across any laptop resolution, OS DPI scaling, or browser zoom level.
      const scaleByHeight = (vh * 0.86) / PHONE_CANONICAL_HEIGHT;
      const scaleByWidth = (vw * 0.9) / PHONE_CANONICAL_WIDTH;
      const nextScale = Math.max(0.35, Math.min(1, scaleByHeight, scaleByWidth));

      setStageState({ ready: true, isDesktop: true, scale: nextScale });
    };

    updateStageScale();
    window.addEventListener("resize", updateStageScale);
    const vv = window.visualViewport;
    vv?.addEventListener("resize", updateStageScale);

    return () => {
      window.removeEventListener("resize", updateStageScale);
      vv?.removeEventListener("resize", updateStageScale);
    };
  }, []);

  const { viewer, isViewOnly, loginAsPrincipal } = useLinkedPartners();
  const isRootHub = ROOT_HUB_ROUTES.has(normalizedPath);
  const showTabs = !hideBottomTabs && resolvedScreen.hub !== "pre-auth";
  const showViewOnlyBanner = isViewOnly && resolvedScreen.hub !== "pre-auth";
  const displayTitle = customTitle ?? resolvedScreen.title;
  const hudScale = Math.max(0.76, Math.min(1, stageState.scale * 1.08));

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#101B6E_0%,#05092E_55%,#020418_100%)] flex items-center justify-center relative select-none">
      {/* Subtle Top-Left Brand Watermark on Desktop Stage */}
      <div
        style={
          stageState.isDesktop
            ? { transform: `scale(${hudScale})`, transformOrigin: "top left" }
            : undefined
        }
        className="hidden lg:flex items-center gap-3 fixed top-5 left-6 z-20"
      >
        <img
          src="/brand/projecthope-mark-reversed.svg"
          alt="ProjectHope"
          className="w-9 h-9 rounded-xl shadow-md"
        />
        <div>
          <p className="text-xs font-bold text-neutral-0 tracking-tight">
            ProjectHope <span className="text-teal-300">Mobile</span>
          </p>
          <p className="text-[11px] text-navy-300">
            Active Route:{" "}
            <code className="text-gold-300 font-mono">{normalizedPath}</code>
          </p>
        </div>
      </div>

      {/* Optional Floating Bottom-Left Stage Control (Anchored to Viewport, Outside Scaled Phone) */}
      {stageBottomLeft && (
        <div
          style={
            stageState.isDesktop
              ? { transform: `scale(${hudScale})`, transformOrigin: "bottom left" }
              : undefined
          }
          className="hidden sm:flex items-center fixed bottom-5 left-6 z-30"
        >
          {stageBottomLeft}
        </div>
      )}

      {/* Floating Bottom-Right Screen Switcher Pill (Unobtrusive so the Phone is the Hero) */}
      <div
        style={
          stageState.isDesktop
            ? { transform: `scale(${hudScale})`, transformOrigin: "bottom right" }
            : undefined
        }
        className="hidden sm:flex items-center gap-2 fixed bottom-5 right-6 z-30"
      >
        <button
          type="button"
          onClick={() => setNavigatorOpen(true)}
          className="px-4 py-2.5 rounded-full bg-navy-900/90 hover:bg-navy-800 text-neutral-0 border border-teal-400/40 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer"
        >
          <Compass className="w-4 h-4 text-teal-300" />
          <span>All Screens ({APP_SCREENS_REGISTRY.length} URLs)</span>
          <span className="px-2 py-0.5 rounded-full bg-teal-400 text-navy-900 font-mono text-[10px] font-extrabold">
            {resolvedScreen.screenId}
          </span>
        </button>
      </div>

      {/* Slide-Over Screen Navigator Drawer (Only opens when user clicks the floating pill) */}
      {navigatorOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-[380px] bg-navy-900 border-l border-navy-800 h-full flex flex-col text-neutral-0 shadow-2xl">
            <div className="p-4 border-b border-navy-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-teal-300">
                  Direct Deep-Link Switcher
                </p>
                <p className="text-sm font-bold text-neutral-0">
                  All {APP_SCREENS_REGISTRY.length} Dedicated App Screens
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNavigatorOpen(false)}
                className="w-8 h-8 rounded-full bg-navy-800 text-navy-200 hover:text-neutral-0 flex items-center justify-center"
                aria-label="Close screen switcher"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 py-2.5 bg-navy-950/70 border-b border-navy-800 flex items-center justify-between text-xs">
              <Link
                href="/splash/"
                onClick={() => setNavigatorOpen(false)}
                className="text-teal-300 font-semibold hover:underline"
              >
                Splash Screen
              </Link>
              <Link
                href="/home/"
                onClick={() => setNavigatorOpen(false)}
                className="text-gold-300 font-semibold hover:underline"
              >
                Home Tab
              </Link>
              <Link
                href="/design-system/"
                onClick={() => setNavigatorOpen(false)}
                className="text-navy-200 font-semibold hover:underline"
              >
                UI Tokens
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto dark-scrollbar p-3 space-y-1.5">
              {APP_SCREENS_REGISTRY.map((item) => {
                const isActive = item.route === normalizedPath;
                return (
                  <Link
                    key={item.screenId}
                    href={item.route}
                    onClick={() => setNavigatorOpen(false)}
                    className={[
                      "block rounded-xl px-3 py-2 text-xs transition-colors border",
                      isActive
                        ? "bg-teal-400 text-navy-900 border-teal-300 font-bold"
                        : "bg-navy-950/50 text-navy-100 border-navy-800 hover:bg-navy-800",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] opacity-80 shrink-0">
                        {item.route}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Realistic iPhone 15 Pro Hardware Chassis (Canonical 375x790 scaled cleanly to viewport on desktop) */}
      <div
        style={
          stageState.isDesktop
            ? {
                transform: `scale(${stageState.scale})`,
                transformOrigin: "center center",
              }
            : undefined
        }
        className={[
          "relative flex items-center justify-center shrink-0 transition-opacity duration-150",
          stageState.isDesktop ? "w-auto h-auto" : "w-full h-full",
          stageState.ready ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {/* Hardware Side Buttons (Desktop/Tablet only) */}
        <div
          className="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-7 bg-navy-700 rounded-l-sm"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -left-[3px] top-40 w-[3px] h-12 bg-navy-700 rounded-l-sm"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -left-[3px] top-56 w-[3px] h-12 bg-navy-700 rounded-l-sm"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -right-[3px] top-44 w-[3px] h-16 bg-navy-700 rounded-r-sm"
          aria-hidden="true"
        />

        {/* Metallic Outer Frame & Inner OLED Screen */}
        <div
          className={[
            "w-full h-full sm:w-[375px] sm:h-[790px]",
            "sm:rounded-[50px] sm:p-[10px] sm:bg-gradient-to-b sm:from-[var(--bezel-top)] sm:via-[var(--bezel-mid)] sm:to-[var(--bezel-bottom)]",
            "sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.14)]",
            "flex flex-col overflow-hidden",
          ].join(" ")}
        >
          <div
            className={[
              "w-full h-full sm:rounded-[40px] flex flex-col overflow-hidden relative",
              splashFade || cleanWhite
                ? "bg-neutral-0 text-neutral-900"
                : fullBleedDark
                ? "bg-[image:var(--gradient-hope)] text-neutral-0"
                : "bg-[var(--color-canvas-app)] text-neutral-900",
            ].join(" ")}
          >
            {/* iOS Status Bar + Dynamic Island (44px) */}
            <div
              className={[
                "h-11 px-6 pt-1 flex items-center justify-between text-[12px] font-bold shrink-0 z-20",
                splashFade
                  ? "absolute top-0 left-0 right-0 bg-transparent text-neutral-0"
                  : fullBleedDark
                  ? "bg-transparent text-neutral-0"
                  : "bg-neutral-0 text-navy-950",
              ].join(" ")}
            >
              <span className="tabular-nums tracking-tight w-12">9:41</span>
              {/* Dynamic Island Cutout */}
              <div
                className="w-[96px] h-[25px] rounded-full bg-[var(--island-bg)] flex items-center justify-end px-2.5 shadow-inner"
                aria-hidden="true"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--island-lens)] ring-1 ring-teal-400/20" />
              </div>
              <div className="flex items-center justify-end gap-1.5 w-12">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <BatteryCharging
                  className={`w-4 h-4 ${
                    splashFade || fullBleedDark ? "text-teal-300" : "text-navy-900"
                  }`}
                />
              </div>
            </div>

            {/* Native Mobile Top Bar: Root Hub Greeting Header vs Sub-Screen Navigation Bar */}
            {!hideTopBar && (
              <>
                {isRootHub ? (
                  /* Native Root Tab Header (Avatar + Greeting + QR & Notification Icons) */
                  <header className="px-4 pt-1.5 pb-3 bg-neutral-0 border-b border-neutral-200/70 flex items-center justify-between gap-2 shrink-0">
                    <Link
                      href="/profile/"
                      className="flex items-center gap-2.5 min-w-0"
                    >
                      <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-300 font-bold text-xs flex items-center justify-center shrink-0 ring-2 ring-teal-400/40">
                        AO
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-neutral-600 font-medium leading-none">
                          Welcome back
                        </p>
                        <p className="text-sm font-extrabold text-navy-900 truncate mt-0.5">
                          Adaeze Okafor
                        </p>
                      </div>
                    </Link>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Link
                        href="/home/id-badge/"
                        className="h-8 px-2.5 rounded-full bg-navy-50 hover:bg-navy-100 text-navy-900 flex items-center gap-1 text-[11px] font-mono font-bold border border-navy-200/80"
                        aria-label="Open Enrollee QR Pass"
                      >
                        <QrCode className="w-3.5 h-3.5 text-teal-700" />
                        <span>ID Pass</span>
                      </Link>
                      <Link
                        href="/home/concierge/"
                        className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-navy-900 flex items-center justify-center relative"
                        aria-label="Notifications and Concierge"
                      >
                        <Bell className="w-4 h-4" />
                        <span className="w-2 h-2 rounded-full bg-teal-500 absolute top-1.5 right-1.5 ring-2 ring-neutral-0" />
                      </Link>
                    </div>
                  </header>
                ) : (
                  /* Native Sub-Screen Navigation Bar (< Back | Centered Screen Title | Help) */
                  <header className="h-12 px-3 bg-neutral-0 border-b border-neutral-200/70 flex items-center justify-between gap-2 shrink-0">
                    <Link
                      href={resolvedScreen.prevRoute || "/home/"}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-navy-900 hover:bg-neutral-100 active:scale-95 transition-all shrink-0"
                      aria-label="Go back"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-[14px] font-bold text-navy-900 truncate text-center flex-1">
                      {displayTitle}
                    </h1>
                    <Link
                      href="/home/concierge/"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-500 hover:text-navy-900 hover:bg-neutral-100 shrink-0"
                      aria-label="Care Concierge Help"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </Link>
                  </header>
                )}
              </>
            )}

            {/* View-Only Session Banner for Linked Partners (Womb Watcher / Spouse / Well Wisher) */}
            {showViewOnlyBanner && viewer.type === "linked_partner" && (
              <div className="px-3.5 py-2 bg-navy-900 text-neutral-0 border-b border-navy-800 flex items-center justify-between gap-2 shrink-0 z-10">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Eye className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <p className="text-[10.5px] font-medium truncate">
                    <span className="font-bold text-teal-300">{viewer.role}</span>
                    {" · "}
                    <span>{viewer.fullName}</span>
                    {" · View-only"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loginAsPrincipal}
                  className="px-2 py-0.5 rounded-full bg-teal-400/20 hover:bg-teal-400/30 border border-teal-300/40 text-teal-200 text-[9.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Switch to Principal
                </button>
              </div>
            )}

            {/* Touch-Scrollable App Content Area (Zero Visible Scrollbar!) */}
            <div
              className={[
                "flex-1 overflow-y-auto no-scrollbar",
                showViewOnlyBanner ? "view-only-surface" : "",
                splashFade
                  ? "p-0 flex flex-col relative"
                  : cleanWhite
                  ? "px-6 pt-1 pb-4 flex flex-col"
                  : fullBleedDark
                  ? "px-5 py-3 flex flex-col"
                  : "px-4 py-3.5 space-y-3.5",
              ].join(" ")}
            >
              {children}
            </div>

            {/* Optional Pinned Bottom Action Bar for Sub-Screens */}
            {stickyFooter && (
              <div className="px-4 pt-2.5 pb-2 bg-neutral-0/95 backdrop-blur-md border-t border-neutral-200/80 shrink-0">
                {stickyFooter}
              </div>
            )}

            {/* Native iOS/Android Frosted Bottom Tab Bar */}
            {showTabs && (
              <nav
                aria-label="App navigation tabs"
                className="h-[58px] bg-neutral-0/95 backdrop-blur-md border-t border-neutral-200/80 grid grid-cols-7 items-center px-1 shrink-0"
              >
                {BOTTOM_TABS.map((tab) => {
                  const isActive = resolvedScreen.hub === tab.id;
                  return (
                    <Link
                      key={tab.id}
                      href={tab.route}
                      className={[
                        "flex flex-col items-center justify-center py-1 rounded-xl transition-all",
                        isActive
                          ? "font-extrabold"
                          : "text-neutral-500 hover:text-navy-900 font-medium",
                      ].join(" ")}
                      style={
                        isActive ? { color: "var(--accent-text)" } : undefined
                      }
                    >
                      <div
                        className={[
                          "w-8 h-6 rounded-full flex items-center justify-center transition-colors",
                          isActive ? "" : "text-neutral-500",
                        ].join(" ")}
                        style={
                          isActive
                            ? {
                                backgroundColor: "var(--accent-soft)",
                                color: "var(--accent-primary)",
                              }
                            : undefined
                        }
                      >
                        {tab.icon}
                      </div>
                      <span className="text-[9.5px] mt-0.5 leading-none tracking-tight">
                        {tab.label}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            )}

            {/* iOS Home Indicator Pill */}
            <div
              className={[
                "h-4 flex items-center justify-center shrink-0",
                splashFade && !showTabs
                  ? "absolute bottom-0 left-0 right-0 bg-transparent pointer-events-none z-20"
                  : fullBleedDark
                  ? "bg-transparent"
                  : "bg-neutral-0",
              ].join(" ")}
            >
              <span
                className={`w-32 h-[4px] rounded-full ${
                  fullBleedDark && !splashFade
                    ? "bg-neutral-0/40"
                    : "bg-neutral-900/20"
                }`}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
