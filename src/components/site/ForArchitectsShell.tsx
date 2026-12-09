import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import SEO from "@/components/site/SEO";
import { FOR_ARCHITECTS_SECTIONS } from "@/lib/forArchitects";
import { cn } from "@/lib/utils";

export default function ForArchitectsShell({
  title,
  description,
  canonical,
  crumb,
  parent,
  heading,
  children,
}: {
  title: string;
  description: string;
  canonical: string;
  crumb?: string;
  parent?: { to: string; label: string };
  heading?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <SiteLayout>
      <SEO title={title} description={description} canonical={canonical} />
      <div className="vogue-titles home-paper pb-20" style={{ paddingTop: 76 }}>
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10 py-8 lg:py-12">
          {(crumb || parent) && (
            <nav aria-label="Breadcrumb" className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
              <Link to="/for-architects" className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]">
                For Architects
              </Link>
              {parent && (
                <>
                  <span aria-hidden="true"> / </span>
                  <Link to={parent.to} className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]">
                    {parent.label}
                  </Link>
                </>
              )}
              {crumb && (
                <>
                  <span aria-hidden="true"> / </span>
                  <span aria-current="page" className="text-ink">{crumb}</span>
                </>
              )}
            </nav>
          )}
          <h1 className={crumb || parent ? "mt-4 text-ink" : "text-ink"} style={{ fontWeight: 400, fontSize: "clamp(2.2rem, 4vw, 3.4rem)", lineHeight: 1.08 }}>
            {heading || crumb || "For architects"}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-ink-soft text-[16px] leading-relaxed">{description}</p>
          <nav aria-label="In this section" className="mt-8 -mx-6 px-6 overflow-x-auto border-y border-ink/10">
            <ul className="flex gap-6 min-w-max">
              {FOR_ARCHITECTS_SECTIONS.map((section) => {
                const active = pathname === section.to || pathname.startsWith(`${section.to}/`);
                return (
                  <li key={section.to}>
                    <Link
                      to={section.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex h-11 items-center font-mono uppercase hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]",
                        active ? "text-ink border-b border-ink" : "text-ink-soft",
                      )}
                      style={{ fontSize: 12, letterSpacing: "0.14em" }}
                    >
                      {section.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          {children}
        </div>
      </div>
    </SiteLayout>
  );
}

export function ExternalLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono uppercase text-ink border-b border-ink pb-0.5 hover:text-accent-terra focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]"
      style={{ fontSize: 12, letterSpacing: "0.12em" }}
    >
      {children}
    </a>
  );
}
