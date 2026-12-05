"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Light and dark themes, following the system setting until the user picks one in the account menu. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
