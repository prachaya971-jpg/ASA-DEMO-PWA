"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import {
  Bell,
  Calendar,
  MapPin,
  ChevronRight,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Bookmark,
} from "lucide-react";

import { EXHIBITORS } from "@/data/expoMock";
import { useGuestMode } from "@/hooks/useGuestMode";
import FloatingBottomNav from "@/components/FloatingBottomNav";
import LoginRequiredModal from "@/components/LoginRequiredModal";
import "./expo.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
});

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function ExpoPage() {
  const router = useRouter();
  const { isMember, loginReason, openLoginModal, closeLoginModal } =
    useGuestMode();

  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Filter states (ที่ใช้งานจริง)
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");

  // Filter sheet states (ค่าชั่วคราวก่อนกด Apply)
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftCategory, setDraftCategory] = useState("");
  const [draftLetter, setDraftLetter] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(EXHIBITORS.map((item) => item.category))),
    []
  );

  const openFilter = () => {
    setDraftCategory(selectedCategory);
    setDraftLetter(selectedLetter);
    setIsFilterOpen(true);
  };

  const handleResetFilter = () => {
    setDraftCategory("");
    setDraftLetter("");
  };

  const handleApplyFilter = () => {
    setSelectedCategory(draftCategory);
    setSelectedLetter(draftLetter);
    setIsFilterOpen(false);
  };

  const filtered = EXHIBITORS.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.booth.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);

    const matchesCategory =
      !selectedCategory || item.category === selectedCategory;

    const matchesLetter =
      !selectedLetter ||
      item.name.trim().toUpperCase().startsWith(selectedLetter);

    return matchesSearch && matchesCategory && matchesLetter;
  });

  const hasActiveFilter = Boolean(selectedCategory || selectedLetter);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!isMember) {
      openLoginModal("Please log in or register to bookmark exhibitors.");
      return;
    }
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className={`${inter.className} ${notoSansThai.className} expo-page`}>
      <div aria-hidden="true" className="expo-glow" />
      <img
        src="/images/architectural-linework.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="expo-linework"
      />

      <div className="expo-shell">
        <header className="expo-header">
          <h1 className="expo-heading">Explore Expo</h1>
          <button
            type="button"
            onClick={() => router.push("/notifications")}
            aria-label="Notifications"
            className="expo-icon-btn"
          >
            <Bell size={19} />
          </button>
        </header>

        <div className="expo-meta-block">
          <div className="expo-meta-title">ASA Architect Expo 2027</div>
          <div className="expo-meta-row">
            <Calendar size={14} /> <span>27 APR - 2 MAY 2027</span>
          </div>
          <div className="expo-meta-row">
            <MapPin size={14} /> <span>IMPACT Muang Thong Thani</span>
          </div>
        </div>

        {/* Floor Plan Card */}
        <div className="floorplan-card">
          <img
            src="/images/image 273.png"
            alt="Floor Plan"
            className="floorplan-img"
          />
          <div className="floorplan-overlay">
            <span className="floorplan-label">FLOOR PLAN</span>
            <button
              type="button"
              onClick={() => alert("Opening Interactive Floor Plan")}
              className="floorplan-btn"
            >
              <span>Explore Map</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Exhibitor Directory */}
        <div className="expo-sec-head">
          <h2 className="expo-sec-title">Exhibitor Directory</h2>
        </div>

        <div className="expo-search-box">
          <Search size={18} color="rgba(255,255,255,0.6)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Booths , brands"
            className="expo-search-input"
          />
        </div>

        <button
          type="button"
          onClick={openFilter}
          className={`expo-filter-btn ${hasActiveFilter ? "active" : ""}`}
        >
          <SlidersHorizontal size={14} />
          <span>
            Filter
            {selectedLetter ? ` · ${selectedLetter}` : ""}
            {selectedCategory ? ` · ${selectedCategory}` : ""}
          </span>
        </button>

        {/* List */}
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "36px 16px",
              color: "rgba(255,255,255,0.55)",
              fontSize: "14px",
            }}
          >
            No exhibitors match your filter.
          </div>
        ) : (
          <div className="exhibitor-list">
            {filtered.map((item) => {
              const isSaved = isMember && savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => router.push(`/expo/${item.id}`)}
                  role="button"
                  tabIndex={0}
                  className="exhibitor-row"
                >
                  <div
                    className="exhibitor-logo-box"
                    style={{ backgroundColor: item.logoBg || "#FFFFFF" }}
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="exhibitor-logo-img"
                    />
                  </div>

                  <div className="exhibitor-info">
                    <div className="exhibitor-booth">{item.booth}</div>
                    <div className="exhibitor-name">{item.name}</div>
                    <span className="exhibitor-cat-pill">{item.category}</span>
                  </div>

                  <button
                    type="button"
                    aria-label="Bookmark"
                    onClick={(e) => toggleSave(e, item.id)}
                    className="bookmark-btn"
                  >
                    <Bookmark
                      size={20}
                      fill={isSaved ? "#FFFFFF" : "none"}
                      color="#FFFFFF"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Filter Bottom Sheet */}
      {isFilterOpen && (
        <div
          className="filter-backdrop"
          onClick={() => setIsFilterOpen(false)}
        >
          <div
            className="filter-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="filter-handle" />
            <h3 className="filter-heading">Filter by:</h3>

            {/* Part 1: Product Categories */}
            <label htmlFor="expo-cat-select" className="filter-label">
              Product Categories
            </label>
            <div className="filter-select-wrap">
              <select
                id="expo-cat-select"
                value={draftCategory}
                onChange={(e) => setDraftCategory(e.target.value)}
                className="filter-select"
              >
                <option value="">Browse Products</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} className="filter-select-icon" />
            </div>

            {/* Part 2: Alphabet A-Z (First Letter) */}
            <div className="filter-alpha-head">
              <button
                type="button"
                onClick={handleResetFilter}
                className="filter-reset-btn"
              >
                Reset
              </button>
            </div>

            <div className="filter-alpha-grid">
              {ALPHABET.map((letter) => {
                const isSelected = draftLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setDraftLetter(isSelected ? "" : letter)}
                    className={`filter-alpha-btn ${isSelected ? "active" : ""}`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            <div className="filter-divider" />

            <div className="filter-actions">
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="filter-close-btn"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleApplyFilter}
                className="filter-apply-btn"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <LoginRequiredModal reason={loginReason} onClose={closeLoginModal} />

      <FloatingBottomNav
        activeTab="map"
        isMember={isMember}
        onRequireLogin={openLoginModal}
      />
    </div>
  );
}