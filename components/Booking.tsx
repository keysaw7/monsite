"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export const CAL_LINK = "mathis-quillet-proximadeus/diagnostic";
const NS = "diagnostic";

/** Calendrier Cal.com intégré. Le script Cal ne se charge qu'à l'ouverture de la fenêtre. */
export function Booking() {
  useEffect(() => {
    let cancelled = false;
    getCalApi({ namespace: NS }).then((cal) => {
      if (cancelled) return;
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: { "cal-brand": "#06190f" },
          dark: { "cal-brand": "#f6f2e8" },
        },
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="booking">
      <div className="booking-loading" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <Cal
        namespace={NS}
        calLink={CAL_LINK}
        className="booking-frame"
        config={{ layout: "month_view" }}
      />
    </div>
  );
}
