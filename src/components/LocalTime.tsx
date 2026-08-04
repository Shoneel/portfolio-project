import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useMediaQuery";

const TIME_ZONE = "Pacific/Fiji";

// Intl owns the offset and any future DST rule, so there is no hardcoded +12.
const withSeconds = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
const withoutSeconds = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hour12: false });

/**
 * Live Suva clock for the hero telemetry line — real data rather than a looped
 * animation. Under reduced motion it drops seconds and ticks once a minute, so
 * the readout stays truthful without a value changing every second.
 */
export function LocalTime() {
  const reduced = useReducedMotion();
  const format = reduced ? withoutSeconds : withSeconds;
  const [now, setNow] = useState(() => format.format(new Date()));

  useEffect(() => {
    setNow(format.format(new Date()));
    const id = window.setInterval(() => setNow(format.format(new Date())), reduced ? 30_000 : 1000);
    return () => window.clearInterval(id);
  }, [format, reduced]);

  return <>{now}</>;
}
