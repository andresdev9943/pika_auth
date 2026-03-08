"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="w-9 h-9 bg-card/80 backdrop-blur-sm border border-primary/10"
        aria-label="Toggle theme"
        disabled
      >
        <Sun className="h-5 w-5" aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 hover:bg-primary/10 transition-all duration-300 bg-card/80 backdrop-blur-sm border border-primary/10 hover:border-primary/30"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
      title={`Currently in ${theme} mode. Click to switch.`}
    >
      {theme === "dark" ? (
        <Sun
          className="h-5 w-5 text-primary transition-transform hover:rotate-180 duration-500"
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="h-5 w-5 text-primary transition-transform hover:-rotate-12 duration-300"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
