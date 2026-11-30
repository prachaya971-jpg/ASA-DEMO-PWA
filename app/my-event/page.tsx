"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { Bell, Calendar, MapPin, Ticket } from "lucide-react";

import { useGuestMode } from "@/hooks/useGuestMode";
import FloatingBottomNav from "@/components/FloatingBottomNav";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "./my-event.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

interface FavoriteItem {
  id: string;
  sessionId: string;
  title: string;
  date: string;
  location: string;
  image: string;
}

interface FavoriteGroup {
  category: string;
  items: FavoriteItem[];
}

const FAVORITE_GROUPS: FavoriteGroup[] = [
  {
    category: "Forum",
    items: [
      {
        id: "fav-f1",
        sessionId: "culture-brand-design",
        title: '"My Works"',
        date: "03 May 2026",
        location: "Jupiter 11-13",
        image: "/images/image 263.png",
      },
      {
        id: "fav-f2",
        sessionId: "unheard-heights-keynote",
        title: '"Design the Life Not the Form"',
        date: "03 May 2026",
        location: "Jupiter 11-13",
        image: "/images/Frame 396 (3).png",
      },
    ],
  },
  {
    category: "Product",
    items: [
      {
        id: "fav-p1",
        sessionId: "passion-sketching",
        title: '"My Works"',
        date: "03 May 2026",
        location: "Jupiter 11-13",
        image: "/images/image 263.png",
      },
      {
        id: "fav-p2",
        sessionId: "workshop-sketchup",
        title: '"Design the Life Not the Form"',
        date: "03 May 2026",
        location: "Jupiter 11-13",
        image: "/images/Frame 396 (3).png",
      },
    ],
  },
  {
    category: "Classroom",
    items: [
      {
        id: "fav-c1",
        sessionId: "passion-sketching",
        title: '"The Passion of Sketching เสน่ห์ของงานมือ สู่งานปัจจุบัน"',
        date: "30 Apr 2026",
        location: "Jupiter 11-13",
        image: "/images/Frame 396 (1).png",
      },
      {
        id: "fav-c2",
        sessionId: "passion-sketching",
        title: '"Passion Sketching with Autodesk SketchBook"',
        date: "30 Apr 2026",
        location: "Jupiter 12-13",
        image: "/images/image 263.png",
      },
    ],
  },
  {
    category: "Seminar",
    items: [
      {
        id: "fav-s1",
        sessionId: "three-generations",
        title: '"In-Between Design"',
        date: "1 May 2026",
        location: "Jupiter 11",
        image: "/images/Frame 396.png",
      },
    ],
  },
];

export default function MyEventPage() {
  const router = useRouter();
  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();
  const [showQrModal, setShowQrModal] = useState(false);

  const handleScanClick = () => {
    alert("Opening QR Item Scanner");
  };

  return (
    <div className={`${inter.className} ${notoSansThai.className} myevent-page`}>
      <div aria-hidden="true" className="myevent-glow" />
      <img
        src="/images/architectural-linework.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="myevent-linework"
      />

      <div className="myevent-shell">
        <header className="myevent-header">
          <h1 className="myevent-heading">My Event</h1>
          {isMember && (
            <button
              type="button"
              onClick={() => router.push("/notifications")}
              aria-label="Notifications"
              className="myevent-icon-btn"
            >
              <Bell size={19} />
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
              <Ticket size={28} color="#FFFFFF" />
            </div>

            <h2
              style={{ margin: "0 0 8px 0", fontSize: "19px", fontWeight: 700 }}
            >
              Access Your Event Pass
            </h2>
            <p
              style={{
                margin: "0 0 24px 0",
                fontSize: "13.5px",
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              Log in or register to view your QR entry badge, bookmarked booths,
              and saved schedule sessions.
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
          /* ================= MEMBER MODE VIEW ================= */
          <>
            {/* 1. Event Pass Ticket (image 322.png) */}
            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              aria-label="Open Event Pass QR Code"
              className="ticket-image-btn"
            >
              <img
                src="/images/image 322.png"
                alt="ASA สถาปนิก '70 - Registration Confirmed"
                draggable={false}
                className="ticket-hero-img"
              />
            </button>

            {/* 2. Expo Item Reservation Banner */}
            <section className="myevent-res-section">
              <div className="myevent-res-card">
                <span className="myevent-res-badge">New!</span>

                <div className="myevent-res-content">
                  <h3 className="myevent-res-title">Expo Item Reservation</h3>
                  <p className="myevent-res-desc">
                    Scan item QR codes to reserve
                  </p>
                  <button
                    type="button"
                    onClick={handleScanClick}
                    className="myevent-res-btn"
                  >
                    Scan now
                  </button>
                </div>

                <img
                  src="/images/สมาร์ตโฟนโปร่งใสพร้อม QR บนแท่นอำพัน 1.png"
                  alt="Scan item QR codes"
                  className="myevent-res-phone"
                />
              </div>
            </section>

            {/* 3. My Favorite Section */}
            <h2 className="fav-main-heading">My Favorite</h2>

            {FAVORITE_GROUPS.map((group) => (
              <section key={group.category} className="fav-group">
                <h3 className="fav-group-title">{group.category}</h3>

                <div className="fav-items-list">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => router.push(`/schedule/${item.sessionId}`)}
                      className="fav-item-row"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="fav-thumb"
                      />
                      <div className="fav-item-body">
                        <div className="fav-item-title">{item.title}</div>
                        <div className="fav-item-meta">
                          <Calendar size={13} />
                          <span>{item.date}</span>
                        </div>
                        <div className="fav-item-meta">
                          <MapPin size={13} />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
      </div>

      {/* Modal แสดง QR Code สำหรับสแกนเข้างาน */}
      {showQrModal && (
        <div
          onClick={() => setShowQrModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.72)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 130,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding:
              "16px 8px max(12px, env(safe-area-inset-bottom, 12px)) 8px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "414px",
              backgroundColor: "#FFFFFF",
              borderRadius: "32px",
              padding: "36px 24px 32px 24px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
              boxSizing: "border-box",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "22px",
                fontWeight: 800,
                color: "#111827",
                letterSpacing: "-0.01em",
              }}
            >
              Your Event Pass is Ready
            </h2>
            <p
              style={{
                margin: "8px 0 32px 0",
                fontSize: "14.5px",
                fontWeight: 400,
                color: "#6B7280",
              }}
            >
              Scan your QR code at the entrance
            </p>

            <div
              style={{
                width: "205px",
                height: "205px",
                margin: "0 auto",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src="/images/2048px-QR_Code_Model_1_Example 1.png"
                alt="Event Pass QR Code"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>

            <div
              style={{
                marginTop: "24px",
                fontSize: "14px",
                fontWeight: 500,
                color: "#9CA3AF",
                letterSpacing: "0.04em",
              }}
            >
              9334243343434434
            </div>

            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              style={{
                marginTop: "24px",
                minWidth: "168px",
                height: "48px",
                padding: "0 32px",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "#222224",
                color: "#FFFFFF",
                fontSize: "15px",
                fontWeight: 700,
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />

      <FloatingBottomNav
        activeTab="pass"
        isMember={isMember}
        onRequireLogin={openLoginModal}
      />
    </div>
  );
}