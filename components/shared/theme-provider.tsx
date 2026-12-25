"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { lightModeEnabled } from "@/config/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme={lightModeEnabled ? undefined : "dark"}
      enableSystem={lightModeEnabled}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
