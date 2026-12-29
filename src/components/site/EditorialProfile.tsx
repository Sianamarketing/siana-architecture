import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SiteLayout from "@/components/site/SiteLayout";
import SEO from "@/components/site/SEO";
import { EditorialProjectList } from "@/components/site/EditorialGuide";
import { editorialProjects } from "@/data/architectCities";
import { profileStructuredData, type ArchitectProfile } from "@/data/architectProfiles";

export default function EditorialProfile({ profile }: { profile: ArchitectProfile }) {
  const editorial = profile.editorial;
  if (!editorial) return null;

  return (
    <SiteLayout>
      <SEO
        title={`${profile.name} - Directory - Siana Architecture`}
        description={editorial.hook}
        canonical={`https://sianaarchitecture.com/d/architects/${profile.slug}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(profileStructuredData(profile))}</script>
      </Helmet>
      <div className="vogue-titles home-paper pb-16" style={{ paddingTop: 76 }}>
        <div className="mx-auto max-w-[980px] px-6 lg:px-10 py-8">
          <nav aria-label="Breadcrumb" className="font-mono uppercase text-warm-gray" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            <Link to="/d/" className="hover:text-ink">Directory</Link>
            <span aria-hidden="true"> / </span>
            <Link to="/d/architects" className="hover:text-ink">Architects</Link>
            {profile.guide && (
              <>
                <span aria-hidden="true"> / </span>
                <Link to={profile.guide.path} className="hover:text-ink">{profile.guide.label}</Link>
              </>
            )}
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-ink">{profile.name}</span>
          </nav>

          <header className="mt-6">
            <p className="font-mono uppercase text-ink" style={{ fontSize: 12, letterSpacing: "0.14em" }}>{editorial.practiceTag}</p>
            <h1 className="mt-3 text-ink" style={{ fontWeight: 400, fontSize: "clamp(2.2rem, 5vw, 3.6rem)", lineHeight: 1.05 }}>
              {profile.name}
            </h1>
            <p className="mt-4 max-w-2xl font-body text-ink text-[18px] leading-snug">{editorial.hook}</p>
            <p className="mt-3 font-body text-ink-soft text-[15px]">{profile.offices[0]?.role}</p>
            <p className="mt-2 font-body text-[15px]">Architect registration: Not verified.</p>
          </header>

          <section className="mt-12 max-w-3xl" aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}>About</h2>
            <p className="mt-4 font-body text-ink text-[16px] leading-relaxed">{editorial.about}</p>
          </section>

          <section className="mt-12 max-w-3xl" aria-labelledby="style-heading">
            <h2 id="style-heading" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}>Style</h2>
            <p className="mt-4 font-body text-ink text-[16px] leading-relaxed">{editorial.style}</p>
          </section>

          <section className="mt-12 max-w-3xl" aria-labelledby="services-heading">
            <h2 id="services-heading" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}>Services</h2>
            <ul className="mt-4 space-y-2 font-body text-ink text-[16px]">
              {editorial.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </section>

          <section className="mt-12" aria-labelledby="projects-heading">
            <h2 id="projects-heading" className="text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}>Projects</h2>
            <p className="mt-3 max-w-2xl font-body text-ink-soft text-[15px]">
              Named completed projects. A photograph appears only when a free license for that project was checked.
            </p>
            <EditorialProjectList projects={editorialProjects(editorial)} />
          </section>

          <details className="mt-14 border border-ink/15 px-4 py-3">
            <summary className="cursor-pointer font-body text-ink text-[16px] min-h-11">Sources</summary>
            <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">
              Checked {profile.checked}. Statements come from that homepage or an independent source linked below. Registration was not rechecked.
            </p>
            <ul className="mt-4 space-y-2">
              {profile.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} className="font-body text-ink text-[15px] underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <p className="mt-10">
            <a href={profile.website} className="font-body text-ink text-[15px] underline underline-offset-4" target="_blank" rel="noopener noreferrer">
              Open homepage, external
            </a>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
