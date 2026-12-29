import { Link } from "react-router-dom";
import { DIRECTORY_CATEGORIES } from "@/lib/directory";
import { FOR_ARCHITECTS_SECTIONS, SIANA_SERVICE } from "@/lib/forArchitects";

const PRIMARY = [
  { to: "/", label: "Home" },
  { to: "/atlas", label: "Map" },
  { to: "/cities", label: "Cities" },
  { to: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-ink/10" style={{ paddingTop: "3rem", paddingBottom: "2rem" }}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Link to="/" className="font-logo text-ink" style={{ fontSize: "1.6rem" }}>siana</Link>

        <nav aria-label="Footer" className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {PRIMARY.slice(0, 3).map((item) => (
            <Link key={item.to} to={item.to} className="font-mono uppercase text-ink hover:text-accent-terra focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]" style={{ fontSize: 13, letterSpacing: "0.14em" }}>
              {item.label}
            </Link>
          ))}
          <div>
            <Link to="/d/" className="font-mono uppercase text-ink hover:text-accent-terra focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]" style={{ fontSize: 13, letterSpacing: "0.14em" }}>
              Directory
            </Link>
            <ul className="mt-3 space-y-2">
              {DIRECTORY_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link to={`/d/${category.slug}`} className="font-body text-ink-soft text-[14px] hover:text-ink">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Link to="/for-architects" className="font-mono uppercase text-ink hover:text-accent-terra focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]" style={{ fontSize: 13, letterSpacing: "0.14em" }}>
              For Architects
            </Link>
            <ul className="mt-3 space-y-2">
              {FOR_ARCHITECTS_SECTIONS.map((section) => (
                <li key={section.to}>
                  <Link to={section.to} className="font-body text-ink-soft text-[14px] hover:text-ink">
                    {section.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={SIANA_SERVICE.href} className="font-body text-ink-soft text-[14px] hover:text-ink">
                  {SIANA_SERVICE.title}
                </Link>
                <span className="mt-1 block font-body text-warm-gray text-[12px]">{SIANA_SERVICE.label}</span>
              </li>
            </ul>
          </div>
          <div>
            <Link to="/about" className="font-mono uppercase text-ink hover:text-accent-terra focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]" style={{ fontSize: 13, letterSpacing: "0.14em" }}>
              About
            </Link>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/contact" className="font-body text-ink-soft text-[14px] hover:text-ink">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/contact?reason=submit" className="font-body text-ink-soft text-[14px] hover:text-ink">
                  Submit a project
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="mt-10 pt-6 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex gap-6">
            <Link to="/practice" className="font-mono uppercase text-warm-gray hover:text-ink" style={{ fontSize: 12, letterSpacing: "0.14em" }}>Research</Link>
            <Link to="/practice?category=news" className="font-mono uppercase text-warm-gray hover:text-ink" style={{ fontSize: 12, letterSpacing: "0.14em" }}>News</Link>
          </div>
          <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.12em" }}>
            © {new Date().getFullYear()} · Architecture, city by city
          </p>
        </div>
      </div>
    </footer>
  );
}
