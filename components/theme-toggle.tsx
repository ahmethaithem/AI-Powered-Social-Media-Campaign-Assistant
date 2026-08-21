"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const currentTheme = theme ?? "system";
  const nextTheme =
    currentTheme === "light"
      ? "dark"
      : currentTheme === "dark"
        ? "system"
        : "light";
  const Icon =
    currentTheme === "light" ? Sun : currentTheme === "dark" ? Moon : Monitor;

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={`Switch theme to ${nextTheme}`}
      title={`Switch theme to ${nextTheme}`}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon className="size-4" />
    </Button>
  );
}
