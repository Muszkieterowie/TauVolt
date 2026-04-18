"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type ThemeChoice = "light" | "dark" | "system";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const active: ThemeChoice =
    theme === "light" || theme === "dark" ? theme : "system";

  const buttons = ["system", "light", "dark"] as const;
  const labels: Record<(typeof buttons)[number], string> = {
    system: mounted && resolvedTheme ? `Match device (${resolvedTheme})` : "Match device theme",
    light: "Light theme",
    dark: "Dark theme",
  };

  return (
    <div className={`theme-toggle ${className}`.trim()} role="group" aria-label="Color theme">
      {buttons.map((value) => (
        <button
          key={value}
          type="button"
          className={`theme-toggle__btn ${active === value ? "is-active" : ""}`}
          aria-pressed={active === value}
          disabled={!mounted}
          aria-label={labels[value]}
          onClick={() => setTheme(value)}
        >
          {value === "system" ? "Auto" : value === "light" ? "Day" : "Night"}
        </button>
      ))}
    </div>
  );
}
