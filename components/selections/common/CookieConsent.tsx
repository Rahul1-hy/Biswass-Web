"use client";

import { useEffect, useState } from "react";

export type CookieConsentType = "accepted" | "rejected" | null;

export default function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsentType>(null);

  useEffect(() => {
    const stored = localStorage.getItem("cookie_consent") as CookieConsentType;
    if (stored) {
      setConsent(stored);
    }
  }, []);

  const giveConsent = (type: CookieConsentType) => {
    localStorage.setItem("cookie_consent", type as string);
    setConsent(type);
  };

  return { consent, giveConsent };
}
