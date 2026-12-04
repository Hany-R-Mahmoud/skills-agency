"use client";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";
const query = "(prefers-color-scheme: dark)";
function subscribe(listener: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const media = window.matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
function systemDark() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches;
}

export function ThemeIconToggle({ theme, onChange, arabic, disabled, className }: {
  theme: Theme; onChange: (next: "light" | "dark") => void; arabic: boolean;
  disabled?: boolean; className?: string;
}) {
  const prefersDark = useSyncExternalStore(subscribe, systemDark, () => false);
  const dark = theme === "dark" || (theme === "system" && prefersDark);
  const label = dark ? (arabic ? "التبديل إلى المظهر الفاتح" : "Switch to light mode") : (arabic ? "التبديل إلى المظهر الداكن" : "Switch to dark mode");
  return <button type="button" className={className} disabled={disabled} aria-label={label} title={label}
    onClick={() => onChange(dark ? "light" : "dark")}
    style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", inlineSize: 44, blockSize: 44, minInlineSize: 44, minBlockSize: 44, padding: 0, flexShrink: 0 }}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></> : <path d="M20.9 13.35A9 9 0 1 1 10.65 3.1a7 7 0 0 0 10.25 10.25Z"/>}
    </svg>
  </button>;
}
