"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";

interface ModeTogglerProps {
  /** Extra classes applied to the button wrapper. */
  className?: string;
}

/**
 * A minimal Sun <-> Moon theme toggle button.
 * Reads and writes next-themes resolved theme. Works with class-based dark mode.
 */
export function ModeToggler({
  className,
}: ModeTogglerProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const toggle = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  return (
    <Button
      variant="outline"
      size="icon"
      className={className}
      onClick={toggle}
      aria-label={
        resolvedTheme === "dark" ? "switch to light mode" : "switch to dark mode"
      }
    >
      <Sun className="h-[1.1rem] w-[1.1rem] fill-yellow-400 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.1rem]  fill-gray-400 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
