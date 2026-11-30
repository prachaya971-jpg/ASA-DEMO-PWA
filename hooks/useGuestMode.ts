"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "asa_user_role";
const ROLE_EVENT = "asa-role-change";

export function useGuestMode() {
  const pathname = usePathname();
  const [isMember, setIsMember] = useState(false);
  const [loginReason, setLoginReason] = useState<string | null>(null);

  const syncRole = useCallback(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role");

    if (roleParam === "member") {
      localStorage.setItem(STORAGE_KEY, "member");
      setIsMember(true);
    } else if (roleParam === "guest") {
      localStorage.removeItem(STORAGE_KEY);
      setIsMember(false);
    } else {
      setIsMember(localStorage.getItem(STORAGE_KEY) === "member");
    }
  }, []);

  useEffect(() => {
    syncRole();
    window.addEventListener(ROLE_EVENT, syncRole);
    return () => window.removeEventListener(ROLE_EVENT, syncRole);
  }, [pathname, syncRole]);

  const setAsMember = () => {
    localStorage.setItem(STORAGE_KEY, "member");
    setIsMember(true);
    window.dispatchEvent(new Event(ROLE_EVENT));
  };

  const setAsGuest = () => {
    localStorage.removeItem(STORAGE_KEY);
    setIsMember(false);
    window.dispatchEvent(new Event(ROLE_EVENT));
  };

  const openLoginModal = (reason: string) => setLoginReason(reason);
  const closeLoginModal = () => setLoginReason(null);

  return {
    isMember,
    setAsMember,
    setAsGuest,
    loginReason,
    openLoginModal,
    closeLoginModal,
  };
}