import { useEffect, type ReactNode } from "react";

/**
 * PC FASTER currently ships with a single, deliberate dark theme.
 * Keep the root color-scheme explicit so native controls follow the site palette.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
    try { localStorage.removeItem("pcfaster-theme"); } catch { /* Storage is optional. */ }
  }, []);
  return <>{children}</>;
}
