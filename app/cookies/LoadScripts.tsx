"use client";

import { useEffect } from "react";
import useCookieConsent from "@/components/selections/common/CookieConsent";

declare global {
  interface Window {
    dataLayer: any[];
    fbq: any;
    clarity: any;
  }
}

export default function LoadScripts() {
  const { consent } = useCookieConsent();

  useEffect(() => {
    if (consent !== "accepted") return;

    /* -------- GA4 -------- */
    const gaScript = document.createElement("script");
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=G-2DEBF64YTV";
    gaScript.async = true;
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "G-2DEBF64YTV");

    /* -------- Facebook Pixel -------- */
    !(function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", "1159220289660539");
    window.fbq("track", "PageView");

    /* -------- Microsoft Clarity -------- */
    (function (c: any, l: any, a: any, r: any, i: any, t?: any, y?: any) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", "ufhj6z0ysk");
  }, [consent]);

  return null;
}
