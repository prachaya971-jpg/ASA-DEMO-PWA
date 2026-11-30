"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import {
  ChevronLeft,
  Bookmark,
  Share2,
  Recycle,
  Leaf,
  Eye,
  Download,
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { EXHIBITORS, SHARED_EXHIBITOR_DETAIL } from "@/data/expoMock";
import { useGuestMode } from "@/hooks/useGuestMode";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "../expo.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function ExhibitorDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "toa";

  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();

  const exhibitor =
    EXHIBITORS.find((item) => item.id === id) || EXHIBITORS[0];
  const detail = SHARED_EXHIBITOR_DETAIL;

  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const handleHeroScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollLeft, clientWidth } = e.currentTarget;
    if (clientWidth > 0) {
      const index = Math.round(scrollLeft / clientWidth);
      setCurrentPhoto(index);
    }
  };

  const handleToggleBookmark = () => {
    if (!isMember) {
      openLoginModal("Please log in or register to bookmark exhibitors.");
      return;
    }
    setSaved((s) => !s);
  };

  return (
    <div className={`${inter.className} ${notoSansThai.className} expo-page`}>
      <div className="detail-shell">
        <div className="detail-hero">
          <div className="detail-hero-slider" onScroll={handleHeroScroll}>
            {detail.heroImages.map((imgSrc, idx) => (
              <div key={idx} className="detail-hero-slide">
                <img
                  src={imgSrc}
                  alt={`${exhibitor.name} ${idx + 1}`}
                  className="detail-hero-img"
                />
              </div>
            ))}
          </div>

          <div className="detail-hero-top">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Back"
              className="detail-circle-btn"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="detail-hero-actions">
              <button
                type="button"
                onClick={handleToggleBookmark}
                aria-label="Bookmark"
                className="detail-circle-btn"
              >
                <Bookmark
                  size={18}
                  fill={isMember && saved ? "#FFFFFF" : "none"}
                />
              </button>
              <button
                type="button"
                onClick={() => alert("Share exhibitor link")}
                aria-label="Share"
                className="detail-circle-btn"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>

          <div className="detail-hero-bottom">
            <span className="detail-pill-badge">Illustrative imagery</span>
            <span className="detail-pill-badge">
              {currentPhoto + 1} / {detail.heroImages.length}
            </span>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-brand-row">
            <div
              className="detail-logo-box"
              style={{ backgroundColor: exhibitor.logoBg || "#FFFFFF" }}
            >
              <img
                src={exhibitor.logo}
                alt={exhibitor.name}
                className="exhibitor-logo-img"
              />
            </div>

            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "19px",
                  fontWeight: 800,
                  lineHeight: 1.25,
                }}
              >
                {exhibitor.name}
              </h1>
              <div
                style={{
                  marginTop: "4px",
                  fontSize: "12.5px",
                  color: "rgba(255,255,255,0.65)",
                }}
              >
                {exhibitor.thaiName}
              </div>
            </div>
          </div>

          <div className="detail-tags">
            {detail.tags.map((tag) => (
              <span key={tag} className="detail-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="detail-booth-card">
            <div>
              <div
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)" }}
              >
                BOOTH
              </div>
              <div style={{ fontSize: "22px", fontWeight: 800 }}>
                {exhibitor.booth}
              </div>
            </div>
            <div className="detail-booth-divider" />
            <div>
              <div style={{ fontSize: "15px", fontWeight: 700 }}>
                {detail.hall}
              </div>
              <div
                style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}
              >
                {detail.venue}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => alert(`Locate Booth ${exhibitor.booth} on Map`)}
            className="detail-map-btn"
          >
            <span>View on Map</span>
          </button>

          <h2 className="detail-section-title">
            Sustainability &amp; Carbon Impact
          </h2>
          <div className="impact-grid">
            <div className="impact-card">
              <Recycle size={18} color="rgba(255,255,255,0.85)" />
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.7)",
                  marginTop: "8px",
                }}
              >
                Reusable Material
              </div>
              <div className="impact-value">{detail.reusableModules}</div>
              <div
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)" }}
              >
                Modules available for reuse
              </div>
            </div>

            <div className="impact-card">
              <Leaf size={18} color="rgba(255,255,255,0.85)" />
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.7)",
                  marginTop: "8px",
                }}
              >
                Carbon Information
              </div>
              <div className="impact-value">{detail.carbonInfo}</div>
              <div
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)" }}
              >
                kgCO2e / module
              </div>
            </div>
          </div>

          <section className="detail-section">
            <h2 className="detail-section-title">About exhibitor</h2>
            <p
              style={{
                margin: "0 0 8px 0",
                fontSize: "13.5px",
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.78)",
              }}
            >
              {expanded ? detail.aboutFull : detail.aboutShort}
            </p>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                color: "#E6196E",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              {expanded ? "Show Less" : "Read More"}
            </button>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-title">Product highlights</h2>
            <div className="products-grid">
              {detail.products.map((prod) => (
                <div key={prod.id}>
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="product-card-img"
                  />
                  <div style={{ fontSize: "13.5px", fontWeight: 700 }}>
                    {prod.title}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.55)",
                      marginTop: "2px",
                    }}
                  >
                    {prod.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-title">Brochures &amp; Catalogs</h2>
            <div className="brochure-card">
              <img
                src={detail.brochure.cover}
                alt={detail.brochure.title}
                style={{
                  width: "56px",
                  height: "70px",
                  borderRadius: "8px",
                  objectFit: "cover",
                  backgroundColor: "#FFFFFF",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {detail.brochure.title}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.55)",
                    marginTop: "4px",
                  }}
                >
                  {detail.brochure.meta}
                </div>
              </div>
              <button
                type="button"
                aria-label="Preview"
                className="detail-circle-btn"
              >
                <Eye size={16} />
              </button>
              <button
                type="button"
                aria-label="Download"
                className="detail-circle-btn"
              >
                <Download size={16} />
              </button>
            </div>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-title">Contact &amp; links</h2>

            <div className="contact-row">
              <div
                style={{ display: "flex", gap: "12px", alignItems: "center" }}
              >
                <Globe size={18} color="rgba(255,255,255,0.7)" />
                <div>
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    Website
                  </div>
                  <div style={{ fontSize: "13.5px" }}>
                    {detail.contact.website}
                  </div>
                </div>
              </div>
              <ArrowUpRight size={18} color="rgba(255,255,255,0.65)" />
            </div>

            <div className="contact-row">
              <div
                style={{ display: "flex", gap: "12px", alignItems: "center" }}
              >
                <Mail size={18} color="rgba(255,255,255,0.7)" />
                <div>
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    Email
                  </div>
                  <div style={{ fontSize: "13.5px" }}>
                    {detail.contact.email}
                  </div>
                </div>
              </div>
              <ArrowUpRight size={18} color="rgba(255,255,255,0.65)" />
            </div>

            <div className="contact-row">
              <div
                style={{ display: "flex", gap: "12px", alignItems: "center" }}
              >
                <Phone size={18} color="rgba(255,255,255,0.7)" />
                <div>
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    Phone
                  </div>
                  <div style={{ fontSize: "13.5px" }}>
                    {detail.contact.phone}
                  </div>
                </div>
              </div>
              <ArrowUpRight size={18} color="rgba(255,255,255,0.65)" />
            </div>

            <div className="contact-row">
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                }}
              >
                <MapPin
                  size={18}
                  color="rgba(255,255,255,0.7)"
                  style={{ marginTop: "2px", flexShrink: 0 }}
                />
                <div>
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    Address
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.45,
                      color: "rgba(255,255,255,0.85)",
                    }}
                  >
                    {detail.contact.address}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />
    </div>
  );
}