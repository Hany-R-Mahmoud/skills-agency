"use client";

import { useEffect } from "react";
import { initializeTheme, subscribeToTheme } from "@/lib/theme";

export default function ThemeBootstrap() {
  useEffect(() => {
    initializeTheme();
    return subscribeToTheme(initializeTheme);
  }, []);
  return null;
}
