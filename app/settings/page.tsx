"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  BellDot,
  FileText,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { useGuestMode } from "@/hooks/useGuestMode";
import "./settings.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function SettingsPage() {
  const router = useRouter();
  const { setAsGuest } = useGuestMode();

  const handleLogout = () => {
    setAsGuest();
    router.push("/home");
  };

  return (
    <div
      className={`${inter.className} ${notoSansThai.className} settings-page`}
    >
      <div aria-hidden="true" className="settings-glow" />
      <img
        src="/images/architectural-linework.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="settings-linework"
      />

      <div className="settings-shell">
        <header className="settings-header">
          <h1 className="settings-heading">Settings</h1>
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="settings-back-btn"
          >
            <ChevronLeft size={19} />
          </button>
        </header>

        <div className="settings-card">
          {/* 1. Language (Mock) */}
          <div className="settings-row">
            <div className="settings-row-left">
              <span className="settings-row-icon">
                <Globe size={18} strokeWidth={1.9} />
              </span>
              <span className="settings-row-label">Language</span>
            </div>
            <div className="settings-row-right">
              <span>English</span>
              <ChevronRight size={17} color="rgba(255, 255, 255, 0.65)" />
            </div>
          </div>

          {/* 2. Notifications (ไปหน้า /notifications) */}
          <button
            type="button"
            onClick={() => router.push("/notifications")}
            className="settings-row clickable"
          >
            <div className="settings-row-left">
              <span className="settings-row-icon">
                <BellDot size={18} strokeWidth={1.9} />
              </span>
              <span className="settings-row-label">Notifications</span>
            </div>
            <div className="settings-row-right">
              <ChevronRight size={17} color="rgba(255, 255, 255, 0.65)" />
            </div>
          </button>

          {/* 3. Terms & Conditions (Mock) */}
          <div className="settings-row">
            <div className="settings-row-left">
              <span className="settings-row-icon">
                <FileText size={18} strokeWidth={1.9} />
              </span>
              <span className="settings-row-label">Terms &amp; Conditions</span>
            </div>
            <div className="settings-row-right">
              <ChevronRight size={17} color="rgba(255, 255, 255, 0.65)" />
            </div>
          </div>

          {/* 4. Privacy Policy (Mock) */}
          <div className="settings-row">
            <div className="settings-row-left">
              <span className="settings-row-icon">
                <ShieldCheck size={18} strokeWidth={1.9} />
              </span>
              <span className="settings-row-label">Privacy Policy</span>
            </div>
            <div className="settings-row-right">
              <ChevronRight size={17} color="rgba(255, 255, 255, 0.65)" />
            </div>
          </div>

          {/* 5. Log out (สลับเป็น Guest Mode แล้วกลับหน้า /home) */}
          <button
            type="button"
            onClick={handleLogout}
            className="settings-row clickable"
          >
            <div className="settings-row-left">
              <span className="settings-row-icon">
                <LogOut size={18} strokeWidth={1.9} />
              </span>
              <span className="settings-row-label">Log out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}