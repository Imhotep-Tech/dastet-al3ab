"use client";

import { useEffect } from "react";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const LAST_CHECK_KEY = "dasta_last_sw_check";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    let swRegistration: ServiceWorkerRegistration | null = null;

    const checkDailyUpdate = (reg: ServiceWorkerRegistration) => {
      if (!navigator.onLine) return;

      const lastCheck = localStorage.getItem(LAST_CHECK_KEY);
      const now = Date.now();

      // Check for update if 24 hours have passed or if never checked before
      if (!lastCheck || now - parseInt(lastCheck, 10) >= ONE_DAY_MS) {
        console.log("Checking for daily application update...");
        reg.update()
          .then(() => {
            localStorage.setItem(LAST_CHECK_KEY, now.toString());
          })
          .catch((err) => {
            console.error("Daily update check failed:", err);
          });
      }
    };

    const registerSW = () => {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          swRegistration = registration;
          console.log("Service Worker registered with scope:", registration.scope);

          // Initial daily check on load
          checkDailyUpdate(registration);

          // Check when device comes online
          const handleOnline = () => {
            if (swRegistration) {
              checkDailyUpdate(swRegistration);
            }
          };
          window.addEventListener("online", handleOnline);

          // Check when app comes to foreground (e.g. TWA reopened)
          const handleVisibilityChange = () => {
            if (document.visibilityState === "visible" && swRegistration) {
              checkDailyUpdate(swRegistration);
            }
          };
          document.addEventListener("visibilitychange", handleVisibilityChange);

          // Auto-reload when new service worker takes control (OTA update applied)
          let refreshing = false;
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            if (!refreshing) {
              refreshing = true;
              console.log("New version detected and activated! Reloading for fresh update...");
              window.location.reload();
            }
          });
        })
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    };

    if (document.readyState === "complete") {
      registerSW();
    } else {
      window.addEventListener("load", registerSW);
      return () => window.removeEventListener("load", registerSW);
    }
  }, []);

  return null;
}
