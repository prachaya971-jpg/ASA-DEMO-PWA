"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import {
  Bell,
  Search,
  MessageSquare,
  Users,
  GraduationCap,
} from "lucide-react";

import {
  ALL_SPEAKERS,
  EVENT_DAYS,
  SCHEDULE_SESSIONS,
  type ScheduleCategory,
} from "@/data/scheduleMock";
import { useGuestMode } from "@/hooks/useGuestMode";
import FloatingBottomNav from "@/components/FloatingBottomNav";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "./schedule.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

const CATEGORIES: { id: ScheduleCategory; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Forum", label: "Forum" },
  { id: "Seminar", label: "Seminar" },
  { id: "Classroom", label: "Classroom" },
];

export default function SchedulePage() {
  const router = useRouter();
  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();

  const [topTab, setTopTab] = useState<"schedule" | "speaker">("schedule");
  const [selectedDayKey, setSelectedDayKey] = useState<string>(
    EVENT_DAYS[0].key
  );
  const [selectedCategory, setSelectedCategory] =
    useState<ScheduleCategory>("All");
  const [query, setQuery] = useState("");

  const activeDay = useMemo(
    () => EVENT_DAYS.find((d) => d.key === selectedDayKey) || EVENT_DAYS[0],
    [selectedDayKey]
  );

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCHEDULE_SESSIONS.filter((session) => {
      const matchesDay = session.dayKey === selectedDayKey;
      const matchesCat =
        selectedCategory === "All" || session.category === selectedCategory;
      const matchesSearch =
        !q ||
        session.title.toLowerCase().includes(q) ||
        session.speakerDisplay.toLowerCase().includes(q) ||
        session.room.toLowerCase().includes(q);
      return matchesDay && matchesCat && matchesSearch;
    });
  }, [selectedDayKey, selectedCategory, query]);

  const filteredSpeakers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SPEAKERS;
    return ALL_SPEAKERS.filter(
      (sp) =>
        sp.name.toLowerCase().includes(q) ||
        sp.role.toLowerCase().includes(q) ||
        (sp.organization && sp.organization.toLowerCase().includes(q))
    );
  }, [query]);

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

      <div className="sched-shell">
        <header className="sched-header">
          <h1 className="sched-heading">
            {topTab === "speaker" ? "Speakers" : "Schedule"}
          </h1>
          {topTab === "speaker" && (
            <button
              type="button"
              onClick={() => router.push("/notifications")}
              aria-label="Notifications"
              className="sched-icon-btn"
            >
              <Bell size={19} />
            </button>
          )}
        </header>

        <div className="sched-segment">
          <button
            type="button"
            onClick={() => setTopTab("schedule")}
            className={`sched-segment-btn ${
              topTab === "schedule" ? "active" : ""
            }`}
          >
            Schedule
          </button>
          <button
            type="button"
            onClick={() => setTopTab("speaker")}
            className={`sched-segment-btn ${
              topTab === "speaker" ? "active" : ""
            }`}
          >
            Speaker
          </button>
        </div>

        {topTab === "schedule" ? (
          <>
            <div className="program-card">
              <div className="program-title">Event Program</div>
              <div className="program-days-grid">
                {EVENT_DAYS.map((day) => {
                  const isActive = day.key === selectedDayKey;
                  return (
                    <button
                      key={day.key}
                      type="button"
                      onClick={() => setSelectedDayKey(day.key)}
                      className={`day-pill ${isActive ? "active" : ""}`}
                    >
                      <span className="day-pill-name">{day.dayShort}</span>
                      <span className="day-pill-num">{day.dateNum}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sched-search-box">
              <Search size={18} color="rgba(255,255,255,0.6)" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search schedule.."
                className="sched-search-input"
              />
            </div>

            <div className="sched-cats-row">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`sched-cat-pill ${isActive ? "active" : ""}`}
                  >
                    {cat.id === "Forum" && <MessageSquare size={14} />}
                    {cat.id === "Seminar" && <Users size={14} />}
                    {cat.id === "Classroom" && <GraduationCap size={15} />}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="sched-date-head">
              <h2 className="sched-date-title">{activeDay.fullDateLabel}</h2>
              <span className="sched-session-count">
                {filteredSessions.length} Session
              </span>
            </div>

            {filteredSessions.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "36px 16px",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "14px",
                }}
              >
                No sessions found for this filter.
              </div>
            ) : (
              <div className="timeline-list">
                {filteredSessions.map((session, index) => {
                  const isFirst = index === 0;
                  const isLast = index === filteredSessions.length - 1;

                  return (
                    <div key={session.id} className="timeline-row">
                      <div className="timeline-time-col">
                        {isFirst ? (
                          <>
                            <div>Open</div>
                            <div>{session.timelineMarker || "10:00"}</div>
                          </>
                        ) : (
                          <div>{session.timelineMarker || ""}</div>
                        )}
                      </div>

                      <div className="timeline-axis">
                        <span className="timeline-dot" />
                        <span className="timeline-line" />
                      </div>

                      <div className="timeline-card-wrap">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => router.push(`/schedule/${session.id}`)}
                          className={`session-card ${session.cardTheme}`}
                        >
                          <div className="session-card-body">
                            <div>
                              <div className="session-meta">
                                {session.timeRange} · {session.room}
                              </div>
                              <div className="session-title">
                                {session.title}
                              </div>
                              <div className="session-speaker">
                                {session.speakerDisplay}
                              </div>
                              {session.category === "Classroom" && (
                                <div className="session-tag-text">
                                  Classroom
                                </div>
                              )}
                            </div>

                            <div className="session-avatars">
                              {session.speakers.map((sp) => (
                                <img
                                  key={sp.id}
                                  src={sp.avatar}
                                  alt={sp.name}
                                  className="session-avatar"
                                />
                              ))}
                            </div>
                          </div>

                          <div className="session-cover-wrap">
                            <img
                              src={session.coverImage}
                              alt={session.title}
                              className="session-cover-img"
                            />
                          </div>
                        </div>

                        {isLast && (
                          <div
                            style={{
                              marginLeft: "-66px",
                              marginTop: "4px",
                              fontSize: "11px",
                              lineHeight: 1.3,
                              color: "rgba(255,255,255,0.72)",
                            }}
                          >
                            <div>Closes</div>
                            <div>17:30</div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="sched-search-box">
              <Search size={18} color="rgba(255,255,255,0.6)" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search speakers..."
                className="sched-search-input"
              />
            </div>

            {filteredSpeakers.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "36px 16px",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "14px",
                }}
              >
                No speakers found.
              </div>
            ) : (
              <div className="speakers-grid">
                {filteredSpeakers.map((sp) => (
                  <div key={sp.id} className="speaker-dir-card">
                    <div className="speaker-dir-img-wrap">
                      <img
                        src={sp.avatar}
                        alt={sp.name}
                        className="speaker-dir-img"
                      />
                    </div>
                    <div className="speaker-dir-name">{sp.name}</div>
                    <div className="speaker-dir-role">{sp.role}</div>
                    {sp.organization && (
                      <div className="speaker-dir-org">{sp.organization}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />

      <FloatingBottomNav
        activeTab="events"
        isMember={isMember}
        onRequireLogin={openLoginModal}
      />
    </div>
  );
}