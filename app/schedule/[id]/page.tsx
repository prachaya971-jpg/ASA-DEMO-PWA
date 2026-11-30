"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { ChevronLeft, Navigation } from "lucide-react";

import { EVENT_DAYS, SCHEDULE_SESSIONS } from "@/data/scheduleMock";
import { useGuestMode } from "@/hooks/useGuestMode";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "../schedule.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

function SeatIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
      <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  );
}

export default function ScheduleDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "passion-sketching";

  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();

  const session =
    SCHEDULE_SESSIONS.find((s) => s.id === id) || SCHEDULE_SESSIONS[0];
  const dayInfo =
    EVENT_DAYS.find((d) => d.key === session.dayKey) || EVENT_DAYS[0];

  const [interested, setInterested] = useState(false);
  const [seatRequested, setSeatRequested] = useState(false);

  const handleToggleInterested = () => {
    if (!isMember) {
      openLoginModal(
        "Please log in or register to save sessions and receive reminders."
      );
      return;
    }
    setInterested((prev) => !prev);
  };

  const handleRequestSeat = () => {
    if (!isMember) {
      openLoginModal(
        "Please log in or register to reserve a seat for this session."
      );
      return;
    }
    setSeatRequested((prev) => !prev);
  };

  return (
    <div className={`${inter.className} ${notoSansThai.className} sched-page`}>
      <div aria-hidden="true" className="sched-glow" />
      <img
        src="/images/architectural-linework.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="sched-linework"
      />

      <div className="sched-detail-shell">
        <div className="sched-poster-card">
          <img
            src={session.posterImage}
            alt={session.title}
            className="sched-poster-img"
          />
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="sched-poster-back"
          >
            <ChevronLeft size={20} />
          </button>
        </div>

        <h1 className="sched-detail-title">{session.detailTitle}</h1>

        <div className="sched-datetime-row">
          <div className="sched-date-badge">
            <span style={{ fontSize: "16px", fontWeight: 800, lineHeight: 1.1 }}>
              {dayInfo.shortDayNum}
            </span>
            <span
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.65)",
                marginTop: "2px",
              }}
            >
              {dayInfo.shortMonth}
            </span>
          </div>

          <div>
            <div style={{ fontSize: "15px", fontWeight: 700 }}>
              {dayInfo.detailDateLabel}
            </div>
            <div
              style={{
                fontSize: "12.5px",
                color: "rgba(255,255,255,0.65)",
                marginTop: "3px",
              }}
            >
              {session.timeRange} (UTC+7)
            </div>
          </div>
        </div>

        <div className="sched-venue-card">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="/images/Group 18329.png"
              alt="Venue map"
              className="sched-map-thumb"
            />
            <div>
              <div style={{ fontSize: "14px", fontWeight: 700 }}>
                {session.venue}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.6)",
                  marginTop: "2px",
                }}
              >
                {session.room}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Navigate to room"
            onClick={() => alert(`Navigate to ${session.room}`)}
            className="sched-nav-square-btn"
          >
            <Navigation size={16} />
          </button>
        </div>

        <section className="sched-detail-sec">
          <h2 className="sched-detail-sec-title">About Agenda</h2>
          <p
            style={{
              margin: 0,
              fontSize: "13.5px",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.78)",
            }}
          >
            {session.aboutAgenda}
          </p>
        </section>

        <section className="sched-detail-sec">
          <h2 className="sched-detail-sec-title">Speaker</h2>
          {session.speakers.map((sp) => (
            <div key={sp.id} className="sched-speaker-row">
              <img
                src={sp.avatar}
                alt={sp.name}
                className="sched-speaker-photo"
              />
              <div>
                <div style={{ fontSize: "14.5px", fontWeight: 700 }}>
                  {sp.name}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.6)",
                    marginTop: "3px",
                  }}
                >
                  {sp.role}
                </div>
              </div>
            </div>
          ))}
        </section>

        {session.isBookable ? (
          <>
            <div className="sched-cta-grid">
              <button
                type="button"
                onClick={handleToggleInterested}
                className={`sched-interest-btn ${
                  isMember && interested ? "saved" : "secondary"
                }`}
              >
                {isMember && interested ? "Interested ✓" : "I'm Interested"}
              </button>

              <button
                type="button"
                onClick={handleRequestSeat}
                className={`sched-request-seat-btn ${
                  isMember && seatRequested ? "requested" : ""
                }`}
              >
                <SeatIcon />
                <span>
                  {isMember && seatRequested
                    ? "Seat Requested ✓"
                    : "Request a Seat"}
                </span>
              </button>
            </div>

            <p className="sched-helper-note">
              Limited seats available. Request a seat in advance to secure your
              spot for this session.
            </p>
          </>
        ) : (
          <>
            <div className="sched-cta-grid">
              <button
                type="button"
                onClick={handleToggleInterested}
                className={`sched-interest-btn ${
                  isMember && interested ? "saved" : ""
                }`}
              >
                {isMember && interested ? "Interested ✓" : "I'm Interested"}
              </button>

              <button type="button" disabled className="sched-booking-btn">
                {session.bookingStatus}
              </button>
            </div>

            <p className="sched-helper-note">
              Save this event and get a reminder, so you don&apos;t miss any
              important conversations.
            </p>
          </>
        )}
      </div>

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />
    </div>
  );
}