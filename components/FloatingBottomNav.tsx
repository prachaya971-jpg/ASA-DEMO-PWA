"use client";

import React from "react";
import { useRouter } from "next/navigation";

export type NavTab = "home" | "map" | "events" | "pass" | "profile";

interface FloatingBottomNavProps {
  activeTab?: NavTab;
  isMember: boolean;
  onRequireLogin: (reason: string) => void;
  onTabSelect?: (tab: NavTab) => void;
}

const GRADIENT_ID = "asa-nav-active-gradient";
const INACTIVE_COLOR = "#D1D1D6";

function NavIcon({ id, active }: { id: NavTab; active: boolean }) {
  const fill = active ? `url(#${GRADIENT_ID})` : INACTIVE_COLOR;

  switch (id) {
    case "home":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.7 2.9a2 2 0 0 1 2.6 0l7.5 6.4A2 2 0 0 1 21.5 10.8V19a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-8.2a2 2 0 0 1 .7-1.5l7.5-6.4ZM12 11.5a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0v-4a1 1 0 0 0-1-1Z"
            fill={fill}
          />
        </svg>
      );

    case "map":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.5 3.3a1.5 1.5 0 0 1 1.2.1l4.6 2.1a.5.5 0 0 0 .4 0l4.6-2.1A1.5 1.5 0 0 1 21.5 4.8v12.9a1.5 1.5 0 0 1-.9 1.4l-5.1 2.3a1.5 1.5 0 0 1-1.2 0l-4.6-2.1a.5.5 0 0 0-.4 0l-4.6 2.1a1.5 1.5 0 0 1-2.2-1.4V7.1a1.5 1.5 0 0 1 .9-1.4l5.1-2.4ZM9 7.8a.9.9 0 0 0-.9.9v7.6a.9.9 0 1 0 1.8 0V8.7a.9.9 0 0 0-.9-.9Zm6 1.5a.9.9 0 0 0-.9.9v7.6a.9.9 0 1 0 1.8 0v-7.6a.9.9 0 0 0-.9-.9Z"
            fill={fill}
          />
        </svg>
      );

    case "events":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M7.5 2.5a1 1 0 0 1 1 1V5h7V3.5a1 1 0 1 1 2 0V5h1A3.5 3.5 0 0 1 22 8.5V9H2v-.5A3.5 3.5 0 0 1 5.5 5h1V3.5a1 1 0 0 1 1-1Z"
            fill={fill}
          />
          <path
            d="M2 11h20v7.5a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 18.5V11Z"
            fill={fill}
          />
        </svg>
      );

    case "pass":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2 7.5A2.5 2.5 0 0 1 4.5 5h15A2.5 2.5 0 0 1 22 7.5v2.1a.5.5 0 0 1-.4.5 2 2 0 0 0 0 3.8.5.5 0 0 1 .4.5v2.1a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5v-2.1a.5.5 0 0 1 .4-.5 2 2 0 0 0 0-3.8.5.5 0 0 1-.4-.5V7.5ZM15 8a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0V9a1 1 0 0 0-1-1Zm0 5a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1Z"
            fill={fill}
          />
        </svg>
      );

    case "profile":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="7.5" r="4" fill={fill} />
          <path
            d="M4.2 19.2c.6-3.2 3.8-5.2 7.8-5.2s7.2 2 7.8 5.2c.2.9-.5 1.8-1.5 1.8H5.7c-1 0-1.7-.9-1.5-1.8Z"
            fill={fill}
          />
        </svg>
      );
  }
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  requiresAuth?: boolean;
}[] = [
  { id: "home", label: "Home" },
  { id: "map", label: "Expo" },
  { id: "events", label: "Schedule" },
  { id: "pass", label: "My Event", requiresAuth: true },
  { id: "profile", label: "Profile", requiresAuth: true },
];

export default function FloatingBottomNav({
  activeTab = "home",
  isMember,
  onRequireLogin,
  onTabSelect,
}: FloatingBottomNavProps) {
  const router = useRouter();

  const handleClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (onTabSelect) {
      onTabSelect(item.id);
      return;
    }

    const roleQuery = isMember ? "?role=member" : "";
    if (item.id === "home") router.push(`/home${roleQuery}`);
    if (item.id === "map") router.push(`/expo${roleQuery}`);
    if (item.id === "events") router.push(`/schedule${roleQuery}`);
    if (item.id === "pass") router.push(`/my-event${roleQuery}`);
    if (item.id === "profile") router.push(`/profile${roleQuery}`);
  };

  
  return (
    <nav
      className="home-nav-wrap"
      style={{
        position: "fixed",
        bottom: "max(18px, env(safe-area-inset-bottom, 18px))",
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 32px)",
        maxWidth: "398px",
        zIndex: 50,
      }}
    >
      {/* Shared SVG Gradient Definition */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={GRADIENT_ID} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0055FF" />
            <stop offset="52%" stopColor="#A61494" />
            <stop offset="100%" stopColor="#FF0015" />
          </linearGradient>
        </defs>
      </svg>

      <div
        style={{
          backgroundColor: "#0A0A0A",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: "9999px",
          padding: "8px 10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4px",
          boxShadow:
            "0 10px 30px rgba(0, 0, 0, 0.75), inset 0 1px 1px rgba(255, 255, 255, 0.22)",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;

          if (isActive) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item)}
                style={{
                  backgroundColor: "#F5F5F5",
                  color: "#000000",
                  border: "none",
                  borderRadius: "9999px",
                  padding: "10px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13.5px",
                  fontWeight: 700,
                  fontFamily: "inherit",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <NavIcon id={item.id} active={true} />
                <span>{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              onClick={() => handleClick(item)}
              style={{
                background: "none",
                border: "none",
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <NavIcon id={item.id} active={false} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}