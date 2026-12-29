import { Link } from "react-router-dom";
import {
  type CityCategory,
  type CityGuide,
  type EditorialImage,
  type EditorialProject,
} from "@/data/architectCities";

const profileUrl = (slug: string) => `/d/architects/${slug}`;

export function ImageCredit({ image }: { image: EditorialImage }) {
  return (
    <p className="mt-2 font-body text-ink-soft text-[13px] leading-relaxed">
      {image.author}.{" "}
      <a href={image.licenseUrl} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
        {image.license}, external
      </a>
      .{" "}
      <a href={image.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
        File page, external
      </a>
      .
    </p>
  );
}

function HomepageFallback({ name, office }: { name: string; office: string }) {
  return (
    <div className="flex h-full min-h-[220px] flex-col justify-center bg-paper-warm px-6 py-8">
      <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
        Homepage screenshot not shown
      </p>
      <p className="mt-3 text-ink" style={{ fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)", lineHeight: 1.15 }}>
        {name}
      </p>
      <p className="mt-2 font-body text-ink-soft text-[15px]">{office}</p>
    </div>
  );
}

export function EditorialFirmCards({ city, category }: { city: CityGuide; category: CityCategory }) {
  return (
    <ol className="mt-10 space-y-8">
      {category.firms.map((row, index) => {
        const firm = city.firms.find((item) => item.slug === row.slug);
        const editorial = firm?.editorial;
        if (!firm || !editorial) return null;
        const shot = editorial.homepageScreenshot ?? null;
        const categoryProjects = editorial.projectsByCategory?.[category.id] ?? editorial.projects;
        const hook = categoryProjects.length >= 2
          ? `${firm.name} completed ${categoryProjects[0].name} and ${categoryProjects[1].name}.`
          : editorial.hook;
        return (
          <li key={firm.slug}>
            <article className="border border-ink/15">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="min-h-[240px] bg-paper-mid">
                  {shot ? (
                    <a href={firm.website} target="_blank" rel="noopener noreferrer" className="block h-full">
                      <img
                        src={shot.src}
                        alt={`Homepage of ${firm.name}`}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        className="h-full max-h-[420px] w-full object-cover object-top lg:max-h-none lg:min-h-[320px]"
                      />
                    </a>
                  ) : (
                    <HomepageFallback name={firm.name} office={firm.office} />
                  )}
                </div>
                <div className="flex flex-col px-5 py-6 lg:px-7">
                  <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-ink" style={{ fontWeight: 400, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", lineHeight: 1.1 }}>
                    <Link to={profileUrl(firm.slug)} className="hover:underline">
                      {firm.name}
                    </Link>
                  </h2>
                  <p className="mt-3 font-body text-ink-soft text-[15px]">{firm.office}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    <li className="border border-ink/20 px-2 py-1 font-mono uppercase text-ink" style={{ fontSize: 11, letterSpacing: "0.12em" }}>
                      {editorial.practiceTag}
                    </li>
                    {editorial.services.slice(0, 3).map((service) => (
                      <li key={service} className="border border-ink/10 px-2 py-1 font-body text-ink-soft text-[13px]">
                        {service}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-body text-ink text-[16px] leading-relaxed">{hook}</p>
                  <p className="mt-6">
                    <Link
                      to={profileUrl(firm.slug)}
                      className="font-mono uppercase text-ink border-b border-ink pb-0.5"
                      style={{ fontSize: 12, letterSpacing: "0.14em" }}
                    >
                      View profile
                    </Link>
                  </p>
                </div>
              </div>
              {shot && (
                <div className="border-t border-ink/10 px-5 py-3">
                  <p className="font-body text-ink-soft text-[13px] leading-relaxed">
                    Homepage of {firm.name}, screenshot {shot.captured}.{" "}
                    <a href={firm.website} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                      Open homepage, external
                    </a>
                    .
                  </p>
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}

export function EditorialMethodology({ intro, methodology }: { intro?: string; methodology?: string }) {
  if (!intro && !methodology) return null;
  return (
    <div className="mt-8 max-w-3xl space-y-4">
      {intro && <p className="font-body text-ink text-[17px] leading-relaxed">{intro}</p>}
      {methodology && (
        <details className="border border-ink/15 px-4 py-3">
          <summary className="cursor-pointer font-body text-ink text-[16px] min-h-11">How this list was checked</summary>
          <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed">{methodology}</p>
        </details>
      )}
    </div>
  );
}

export function EditorialProjectList({ projects }: { projects: EditorialProject[] }) {
  return (
    <div className="mt-6 space-y-10">
      {projects.map((project) => (
        <article key={project.name} className="border-t border-ink/15 pt-6">
          {project.image ? (
            <figure>
              <img
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                className="w-full max-h-[520px] object-cover bg-paper-mid"
              />
              <figcaption className="mt-3">
                <ImageCredit image={project.image} />
              </figcaption>
            </figure>
          ) : (
            <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
              Photograph not shown
            </p>
          )}
          <h3 className="mt-4 text-ink" style={{ fontWeight: 400, fontSize: "1.45rem" }}>
            <a href={project.sourceUrl} className="hover:underline" target="_blank" rel="noopener noreferrer">
              {project.name}
            </a>
          </h3>
          <p className="mt-2 font-body text-ink-soft text-[15px]">
            {project.location}. {project.year}.
          </p>
          <p className="mt-3 max-w-3xl font-body text-ink text-[16px] leading-relaxed">{project.summary}</p>
        </article>
      ))}
    </div>
  );
}
