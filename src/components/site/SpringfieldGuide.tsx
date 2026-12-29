import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SiteLayout from "@/components/site/SiteLayout";
import SEO from "@/components/site/SEO";
import FirmMark from "@/components/site/FirmMark";
import {
  documentTitle,
  registrationLine,
  type CityCategory,
  type CityGuide,
  type SourceLink,
} from "@/data/architectCities";
import type { ArchitectProfile } from "@/data/architectProfiles";

const SITE = "https://sianaarchitecture.com";
const profileUrl = (slug: string) => `/d/architects/${slug}`;

export function GuideShell({
  title,
  summary,
  path,
  edition,
  crumbs,
  jsonLd,
  robots,
  wide,
  children,
}: {
  title: string;
  summary: string;
  path: string;
  edition: string;
  crumbs: { label: string; to?: string }[];
  jsonLd: unknown;
  robots?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <SiteLayout>
      <SEO title={documentTitle(title, edition)} description={summary} canonical={`${SITE}${path}`} robots={robots} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="vogue-titles home-paper pb-16" style={{ paddingTop: 76 }}>
        <div className={`mx-auto px-6 lg:px-10 py-8 ${wide ? "max-w-[1180px]" : "max-w-[1040px]"}`}>
          <nav aria-label="Breadcrumb" className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                {index > 0 && <span aria-hidden="true"> / </span>}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-ink">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="text-ink">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="mt-4 text-ink" style={{ fontWeight: 400, fontSize: "clamp(2.1rem, 4vw, 3.3rem)", lineHeight: 1.08 }}>
            {title}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-ink text-[17px] leading-relaxed">{summary}</p>
          {children}
          <p className="mt-10">
            <Link to="/d/architects" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>Back to Architects</Link>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}

export function Shortlist({ firms }: { firms: ArchitectProfile[] }) {
  return (
    <section className="mt-10" aria-labelledby="shortlist-heading">
      <h2 id="shortlist-heading" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>Shortlist</h2>
      <ol className="mt-4 space-y-3">
        {firms.map((firm, index) => (
          <li key={firm.slug} className="border border-ink/15 px-4 py-3">
            <div className="flex flex-col items-start gap-1">
              <FirmMark profile={firm} compact />
              <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.12em" }}>{index + 1}</p>
              <Link to={profileUrl(firm.slug)} className="text-ink hover:underline" style={{ fontSize: "1.15rem" }}>{firm.name}</Link>
            </div>
            <p className="mt-2 font-body text-ink text-[15px] leading-snug">{firm.experience}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CategoryFirmList({
  rows,
  label,
}: {
  rows: { firm: ArchitectProfile; evidence: string }[];
  label: string;
}) {
  return (
    <>
      <ol className="mt-8 md:hidden space-y-3">
        {rows.map(({ firm, evidence }, index) => (
          <li key={firm.slug} className="border border-ink/15 px-4 py-3">
            <div className="flex flex-col items-start gap-1">
              <FirmMark profile={firm} compact />
              <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.12em" }}>{index + 1}</p>
              <Link to={profileUrl(firm.slug)} className="text-ink" style={{ fontSize: "1.15rem" }}>{firm.name}</Link>
            </div>
            <p className="mt-2 font-body text-ink text-[15px] leading-snug">{evidence}</p>
            {registrationLine(firm) && <p className="mt-2 font-body text-[15px] leading-snug">{registrationLine(firm)}</p>}
            <a href={firm.website} className="mt-2 inline-block font-body text-ink text-[15px] underline underline-offset-4" target="_blank" rel="noopener noreferrer">Practice website, external</a>
          </li>
        ))}
      </ol>
      <div className="mt-8 hidden md:block border border-ink/15" role="region" aria-label={label}>
        <table className="w-full table-fixed text-left">
          <thead className="bg-paper-warm font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
            <tr>
              <th className="w-[8%] px-3 py-3 font-medium">Rank</th>
              <th className="w-[28%] px-3 py-3 font-medium">Practice</th>
              <th className="w-[40%] px-3 py-3 font-medium">Evidence</th>
              <th className="w-[24%] px-3 py-3 font-medium">Architect registration</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ firm, evidence }, index) => (
              <tr key={firm.slug} className="border-t border-ink/10 align-top">
                <td className="px-3 py-3 font-body text-[15px]">{index + 1}</td>
                <th scope="row" className="px-3 py-3 font-normal">
                  <div className="flex flex-col items-start gap-1">
                    <FirmMark profile={firm} compact />
                    <Link to={profileUrl(firm.slug)} className="text-ink hover:underline break-words">{firm.name}</Link>
                  </div>
                </th>
                <td className="px-3 py-3 font-body text-[15px] leading-snug break-words">{evidence}</td>
                <td className="px-3 py-3 font-body text-[15px] leading-snug break-words">
                  {registrationLine(firm)}
                  <a href={firm.website} className="mt-1 block text-ink underline underline-offset-4" target="_blank" rel="noopener noreferrer">Practice website, external</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function CategoryCards({ city, currentPath, className = "mt-10" }: { city: CityGuide; currentPath: string; className?: string }) {
  const cards = city.categories.filter((category) => category.path !== currentPath);
  const heading = currentPath === city.path ? "Categories" : "Other categories";
  return (
    <nav aria-label={heading} className={className}>
      <h2 className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>{heading}</h2>
      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentPath !== city.path && (
          <li>
            <Link to={city.path} className="block h-full border border-ink/15 px-4 py-4 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]">
              <span className="block text-ink" style={{ fontSize: "1.2rem", lineHeight: 1.2 }}>{city.title}</span>
              <span className="mt-2 block font-body text-ink-soft text-[15px] leading-snug">The {city.city} hub and the overall shortlist.</span>
            </Link>
          </li>
        )}
        {cards.map((category) => (
          <li key={category.path}>
            <Link to={category.path} className="block h-full border border-ink/15 px-4 py-4 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]">
              <span className="block text-ink" style={{ fontSize: "1.2rem", lineHeight: 1.2 }}>{category.crumb}</span>
              <span className="mt-2 block font-body text-ink-soft text-[15px] leading-snug">{category.card}</span>
              <span className="mt-2 block font-body text-ink text-[15px]">{firmCountLabel(category)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function GuideSources({ note, links }: { note: string; links: SourceLink[] }) {
  const license = links.find((link) => link.href.startsWith("http"));
  const label = license?.label.replace(/, external$/, "") ?? "";
  return (
    <details className="mt-14 border border-ink/15 px-4 py-3">
      <summary className="cursor-pointer font-body text-ink text-[16px] min-h-11">Sources</summary>
      <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
        {label && note.includes(label) ? note.split(label).map((part, index) => (
          index === 0 ? part : (
            <span key={index}>
              <a href={license!.href} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">{label}</a>
              {part}
            </span>
          )
        )) : note}
      </p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href + link.label}>
            {link.href.startsWith("/") ? (
              <Link to={link.href} className="font-body text-ink text-[15px] underline underline-offset-4">{link.label}</Link>
            ) : (
              <a href={link.href} className="font-body text-ink text-[15px] underline underline-offset-4" target="_blank" rel="noopener noreferrer">{link.label}</a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}

function firmCountLabel(category: CityCategory): string {
  const count = category.firms.length;
  return count === 1 ? "1 firm" : `${count} firms`;
}
