"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { Settings, Pencil, User } from "lucide-react";

import { MEMBER_PROFILE_MOCK } from "@/data/profileMock";
import { useGuestMode } from "@/hooks/useGuestMode";
import FloatingBottomNav from "@/components/FloatingBottomNav";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "./profile.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

function ArchitectureCoverArt() {
  return (
    <svg
      viewBox="0 0 400 130"
      preserveAspectRatio="xMidYMid slice"
      className="profile-cover-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A9C2DA" />
          <stop offset="55%" stopColor="#6D89A6" />
          <stop offset="100%" stopColor="#28384B" />
        </linearGradient>
        <linearGradient id="leftFacade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1B2736" />
          <stop offset="55%" stopColor="#4F6B88" />
          <stop offset="100%" stopColor="#8CA8C4" />
        </linearGradient>
        <linearGradient id="rightFacade" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1A2635" />
          <stop offset="55%" stopColor="#4B6682" />
          <stop offset="100%" stopColor="#8BA7C2" />
        </linearGradient>
      </defs>

      <rect width="400" height="130" fill="url(#skyGrad)" />

      {/* Center Curved Atrium */}
      <path
        d="M95 0 C130 62, 270 62, 305 0 L335 130 L65 130 Z"
        fill="#395068"
      />
      <path
        d="M112 0 C142 52, 258 52, 288 0"
        fill="none"
        stroke="#B9CFE4"
        strokeWidth="3"
      />
      <path
        d="M104 14 C140 68, 260 68, 296 14"
        fill="none"
        stroke="#92AEC9"
        strokeWidth="2.5"
      />
      <path
        d="M96 28 C138 84, 262 84, 304 28"
        fill="none"
        stroke="#7391AE"
        strokeWidth="2.5"
      />
      <path
        d="M90 44 C138 100, 262 100, 310 44"
        fill="none"
        stroke="#526F8C"
        strokeWidth="2.5"
      />

      {/* Left Wing Louvers */}
      <path
        d="M0 0 L108 0 C130 58, 128 98, 118 130 L0 130 Z"
        fill="url(#leftFacade)"
      />
      <g stroke="#182330" strokeWidth="2.2" opacity="0.72">
        <path d="M0 12 Q65 18 114 26" fill="none" />
        <path d="M0 26 Q65 32 118 40" fill="none" />
        <path d="M0 40 Q65 46 121 54" fill="none" />
        <path d="M0 54 Q65 60 123 68" fill="none" />
        <path d="M0 68 Q65 74 124 82" fill="none" />
        <path d="M0 82 Q65 88 123 96" fill="none" />
        <path d="M0 96 Q65 102 121 110" fill="none" />
        <path d="M0 110 Q65 116 119 124" fill="none" />
      </g>

      {/* Right Wing Louvers */}
      <path
        d="M400 0 L292 0 C270 58, 272 98, 282 130 L400 130 Z"
        fill="url(#rightFacade)"
      />
      <g stroke="#182330" strokeWidth="2.2" opacity="0.72">
        <path d="M400 12 Q335 18 286 26" fill="none" />
        <path d="M400 26 Q335 32 282 40" fill="none" />
        <path d="M400 40 Q335 46 279 54" fill="none" />
        <path d="M400 54 Q335 60 277 68" fill="none" />
        <path d="M400 68 Q335 74 276 82" fill="none" />
        <path d="M400 82 Q335 88 277 96" fill="none" />
        <path d="M400 96 Q335 102 279 110" fill="none" />
        <path d="M400 110 Q335 116 281 124" fill="none" />
      </g>
    </svg>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();

  const profile = MEMBER_PROFILE_MOCK;

  return (
    <div className={`${inter.className} ${notoSansThai.className} profile-page`}>
      <div aria-hidden="true" className="profile-glow" />
      <img
        src="/images/architectural-linework.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="profile-linework"
      />

      <div className="profile-shell">
        <header className="profile-header">
          <h1 className="profile-heading">Profile</h1>
          {isMember && (
            <button
              type="button"
              onClick={() => router.push("/settings")}
              aria-label="Settings"
              className="profile-icon-btn"
            >
              <Settings size={19} />
            </button>
          )}
        </header>

        {!isMember ? (
          /* ================= GUEST MODE VIEW ================= */
          <div
            style={{
              marginTop: "80px",
              textAlign: "center",
              maxWidth: "320px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "9999px",
                margin: "0 auto 18px auto",
                background:
                  "linear-gradient(135deg, rgba(0,68,255,0.28) 0%, rgba(128,25,156,0.35) 55%, rgba(230,25,25,0.28) 100%)",
                border: "1px solid rgba(255,255,255,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <User size={28} color="#FFFFFF" />
            </div>

            <h2
              style={{ margin: "0 0 8px 0", fontSize: "19px", fontWeight: 700 }}
            >
              ASA Member Profile
            </h2>
            <p
              style={{
                margin: "0 0 24px 0",
                fontSize: "13.5px",
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              Log in or register to view your ASA membership status, personal
              details, and architect license profile.
            </p>

            <button
              type="button"
              onClick={() => router.push("/login")}
              style={{
                width: "100%",
                height: "48px",
                borderRadius: "9999px",
                border: "none",
                background:
                  "linear-gradient(90deg, #E61919 0%, #80199C 52%, #0044FF 100%)",
                color: "#FFFFFF",
                fontSize: "14.5px",
                fontWeight: 700,
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              Log In / Register
            </button>
          </div>
        ) : (
          /* ================= MEMBER MODE VIEW (MOCK) ================= */
          <>
           {/* 1. Cover Banner + Overlapping Avatar */}
            <div className="profile-hero">
              <div className="profile-cover-box">
                <img
                  src="/images/Frame 1984078192.png"
                  alt="Architecture Cover"
                  className="profile-cover-img"
                />
              </div>

              <div className="profile-avatar-wrap">
                <img
                  src={profile.avatar}
                  alt={profile.fullName}
                  className="profile-avatar-img"
                />
              </div>

              <h2 className="profile-display-name">{profile.fullName}</h2>
            </div>
            {/* 2. ASA Member Status Card */}
            <div className="profile-member-card">
              <h3 className="profile-member-badge-title">
                {profile.membershipTitle}
              </h3>
              <div className="profile-member-dates">
                <div>
                  <div className="profile-member-date-label">Member Since</div>
                  <div className="profile-member-date-val">
                    {profile.memberSince}
                  </div>
                </div>

                <div aria-hidden="true" className="profile-member-divider" />

                <div>
                  <div className="profile-member-date-label">Expiry Date</div>
                  <div className="profile-member-date-val">
                    {profile.expiryDate}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Personal Detail */}
            <section className="profile-section">
              <div className="profile-section-head">
                <h3 className="profile-section-title">Personal Detail</h3>
                <button type="button" className="profile-edit-btn">
                  <Pencil size={11} />
                  <span>Edit Profile</span>
                </button>
              </div>

              <div className="profile-field-list">
                {profile.personalDetails.map((field) => (
                  <div key={field.label} className="profile-field-row">
                    <div className="profile-field-label">{field.label}</div>
                    <div className="profile-field-value">{field.value}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Education */}
            <section className="profile-section">
              <div className="profile-section-head">
                <h3 className="profile-section-title">Education</h3>
              </div>

              <div className="profile-field-list">
                {profile.education.map((field) => (
                  <div key={field.label} className="profile-field-row">
                    <div className="profile-field-label">{field.label}</div>
                    <div className="profile-field-value">{field.value}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Professional Information */}
            <section className="profile-section">
              <div className="profile-section-head">
                <h3 className="profile-section-title">
                  Professional Information
                </h3>
              </div>

              <div className="profile-field-list">
                {profile.professionalInfo.map((field) => (
                  <div key={field.label} className="profile-field-row">
                    <div className="profile-field-label">{field.label}</div>
                    <div className="profile-field-value">{field.value}</div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />

      <FloatingBottomNav
        activeTab="profile"
        isMember={isMember}
        onRequireLogin={openLoginModal}
      />
    </div>
  );
}