"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { disableCursorBit, preferenceKey, reducedMotionQuery, reduceMotionBit } from "./preferences";
import "./motion.css";

const preferenceEvent = "shelter-preference-change";
let browserPreferences = 0;
let memoryOnly = false;

function getPreferences() {
  if (memoryOnly) return browserPreferences;
  try {
    const saved = window.localStorage.getItem(preferenceKey);
    if (saved !== null && /^[0-3]$/.test(saved)) return Number(saved);
  } catch {
    return browserPreferences;
  }
  return 0;
}

function togglePreference(bit: number) {
  browserPreferences = getPreferences() ^ bit;
  try {
    window.localStorage.setItem(preferenceKey, String(browserPreferences));
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(preferenceEvent));
}

function subscribePreferences(listener: () => void) {
  window.addEventListener(preferenceEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(preferenceEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

function subscribeSystemMotion(listener: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function getSystemMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

const MotionContext = createContext({
  reduceMotion: false,
  systemReduced: false,
  userReduced: false,
  cursorOff: false,
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const preferences = useSyncExternalStore(subscribePreferences, getPreferences, () => 0);
  const systemReduced = useSyncExternalStore(subscribeSystemMotion, getSystemMotion, () => false);
  const userReduced = Boolean(preferences & reduceMotionBit);
  const cursorOff = Boolean(preferences & disableCursorBit);
  const reduceMotion = systemReduced || userReduced;

  useEffect(() => {
    const browserReduced = getSystemMotion() || Boolean(getPreferences() & reduceMotionBit);
    document.documentElement.toggleAttribute("data-shelter-reduced", browserReduced);
  }, [reduceMotion]);

  useEffect(() => {
    const root = document.documentElement;
    const syncVisibility = () => root.toggleAttribute("data-shelter-hidden", document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      root.removeAttribute("data-shelter-hidden");
      root.removeAttribute("data-shelter-reduced");
    };
  }, []);

  return (
    <MotionContext.Provider value={{ reduceMotion, systemReduced, userReduced, cursorOff }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreferences() {
  return useContext(MotionContext);
}

export function MotionSettings({ className = "" }: { className?: string }) {
  const { systemReduced, userReduced, cursorOff } = useMotionPreferences();

  return (
    <details className={`motion-settings ${className}`}>
      <summary>
        <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M3 5h8m4 0h2M3 10h2m4 0h8M3 15h9m4 0h1" />
          <circle cx="13" cy="5" r="2" /><circle cx="7" cy="10" r="2" /><circle cx="14" cy="15" r="2" />
        </svg>
        Motion settings
      </summary>
      <div className="motion-settings-options">
        <button type="button" aria-pressed={userReduced || systemReduced} disabled={systemReduced} onClick={() => togglePreference(reduceMotionBit)}>
          Reduce motion<span aria-hidden="true">{userReduced || systemReduced ? "On" : "Off"}</span>
        </button>
        <button type="button" aria-pressed={cursorOff} onClick={() => togglePreference(disableCursorBit)}>
          Use native cursor<span aria-hidden="true">{cursorOff ? "On" : "Off"}</span>
        </button>
        {systemReduced && <small>Reduced motion follows your device setting.</small>}
      </div>
    </details>
  );
}
