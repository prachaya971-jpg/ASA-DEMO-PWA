"use client";

import React, { useEffect, useState } from "react";
import "@/app/splash.css";

export default function AppSplash() {
  const [visible, setVisible] = useState(true);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    // ถ้าเปิดแอปไปแล้วในรอบนี้ ไม่ต้องโชว์ซ้ำ
    if (sessionStorage.getItem("architect70_splash_seen")) {
      setVisible(false);
      return;
    }

    const fadeTimer = setTimeout(() => {
      setHiding(true);
    }, 1800); // ค้างไว้ 1.8 วิ แล้วเริ่มจาง

    const removeTimer = setTimeout(() => {
      sessionStorage.setItem("architect70_splash_seen", "true");
      setVisible(false);
    }, 2250); // เอาออกจากหน้าจอหลังจางเสร็จ

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`splash-overlay ${hiding ? "is-hiding" : ""}`}>
      <div className="splash-shell">
        <img
          src="/images/asa-logo.png"
          alt="ASA | สถาปนิก'70"
          className="splash-logo"
        />
        <img
          src="/images/hero-architect70.png"
          alt="Architect'70"
          className="splash-art"
        />
        <img
          src="/images/Screenshot 2569-10-27 at 13.56.27 5.png"
          alt="สถาปนิก'70 UNHEARD HEIGHTS 27 APR - 02 MAY 2027"
          className="splash-banner"
        />
      </div>
    </div>
  );
}