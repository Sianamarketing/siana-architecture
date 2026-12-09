import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/atlas", label: "Map" },
  { to: "/cities", label: "Cities" },
  { to: "/d/", label: "Directory" },
  { to: "/for-architects", label: "For Architects" },
  { to: "/about", label: "About" },
];


export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isActive = (to: string) => {
    if (to.startsWith("/#") || to === "/") return location.pathname === "/";
    if (to === "/d/") return location.pathname === "/d" || location.pathname.startsWith("/d/");
    if (to === "/for-architects") return location.pathname === "/for-architects" || location.pathname.startsWith("/for-architects/");
    return location.pathname.startsWith(to);
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 nav-frost">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-[76px] flex items-center justify-between">
          <Link
            to="/"
            className="font-logo text-ink hover:opacity-80 transition-opacity leading-none"
            style={{ fontSize: "2rem" }}
          >
            siana
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-mono uppercase px-3 py-2 transition-colors duration-200 text-ink/70 hover:text-ink link-underline",
                    active && "text-ink is-active"
                  )}
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.18em",
                    fontWeight: 400,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="md:hidden p-2 -mr-2 text-ink press"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
              <line x1="2" y1="6" x2="18" y2="6" />
              <line x1="2" y1="14" x2="18" y2="14" />
            </svg>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-paper flex flex-col fade-in">
          <div className="flex items-center justify-between h-[76px] px-6">
            <Link to="/" className="font-logo text-ink leading-none" style={{ fontSize: "2rem" }}>
              siana
            </Link>
            <button
              className="p-2 -mr-2 text-ink press"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1">
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-6 px-10">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-display text-[24px] text-ink hover:opacity-60 press",
                    active && "border-b border-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
