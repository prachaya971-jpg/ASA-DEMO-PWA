"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

interface LoginRequiredModalProps {
  reason: string | null;
  onClose: () => void;
}

export default function LoginRequiredModal({
  reason,
  onClose,
}: LoginRequiredModalProps) {
  const router = useRouter();

  if (!reason) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.72)",
        backdropFilter: "blur(6px)",
        zIndex: 120,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "340px",
          backgroundColor: "#161618",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: "24px",
          padding: "28px 22px 22px 22px",
          textAlign: "center",
          color: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.85)",
        }}
      >
        {/* Top Icon Circle */}
        <div
          style={{
            width: "54px",
            height: "54px",
            borderRadius: "9999px",
            margin: "0 auto 16px auto",
            background:
              "linear-gradient(135deg, rgba(0,68,255,0.28) 0%, rgba(128,25,156,0.35) 55%, rgba(230,25,25,0.28) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Lock size={22} color="#FFFFFF" />
        </div>

        <h3
          style={{
            margin: "0 0 8px 0",
            fontSize: "18px",
            fontWeight: 800,
          }}
        >
          Log In Required
        </h3>

        <p
          style={{
            margin: "0 0 22px 0",
            fontSize: "13.5px",
            lineHeight: 1.5,
            color: "rgba(255, 255, 255, 0.7)",
          }}
        >
          {reason}
        </p>

        <button
          type="button"
          onClick={() => {
            onClose();
            router.push("/login");
          }}
          style={{
            width: "100%",
            height: "46px",
            borderRadius: "9999px",
            border: "none",
            background:
              "linear-gradient(90deg, #E61919 0%, #80199C 52%, #0044FF 100%)",
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: 700,
            fontFamily: "inherit",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Log In / Register
        </button>

        <button
          type="button"
          onClick={onClose}
          style={{
            width: "100%",
            height: "44px",
            borderRadius: "9999px",
            border: "none",
            backgroundColor: "#242426",
            color: "rgba(255, 255, 255, 0.85)",
            fontSize: "13.5px",
            fontWeight: 600,
            fontFamily: "inherit",
            cursor: "pointer",
          }}
        >
          Maybe Later
        </button>
      </div>
    </div>
  );
}