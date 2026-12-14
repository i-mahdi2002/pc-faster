import { createContext, useContext, useEffect, useState, type ReactNode, type AnchorHTMLAttributes } from "react";

/**
 * Tiny hash router: #/path?query#anchor. No server rewrite rules needed → trivial to host under PHP/Apache/Nginx.
 * A link like "/#services" navigates home and scrolls to the element with id="services".
 */
export interface Route { path: string; query: URLSearchParams; anchor: string }
const parse = (): Route => {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [main, anchor = ""] = raw.split("#");
  const [path, qs] = main.split("?");
  return { path: path || "/", query: new URLSearchParams(qs ?? ""), anchor };
};

const Ctx = createContext<Route>({ path: "/", query: new URLSearchParams(), anchor: "" });
export const useRoute = () => useContext(Ctx);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => {
      const r = parse();
      setRoute(r);
      setTimeout(() => {
        if (r.anchor) document.getElementById(r.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0 });
      }, 60);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return <Ctx.Provider value={route}>{children}</Ctx.Provider>;
}

export const toHref = (to: string) => (to.startsWith("#") || /^(https?:|tel:|mailto:)/.test(to) ? to : `#${to}`);

export function Link({ to, ...rest }: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return <a href={toHref(to)} {...rest} />;
}
