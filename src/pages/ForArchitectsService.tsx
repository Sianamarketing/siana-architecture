import { Link } from "react-router-dom";
import ForArchitectsShell, { ExternalLink } from "@/components/site/ForArchitectsShell";
import { SIANA_SERVICE } from "@/lib/forArchitects";

export default function ForArchitectsService() {
  return (
    <ForArchitectsShell
      title="Get your work seen - Siana Architecture"
      description="Siana's own service for architecture practices that want their work found. This is not an independent directory listing."
      canonical="https://sianaarchitecture.com/for-architects/get-your-work-seen"
      crumb={SIANA_SERVICE.title}
    >
      <article className="mt-10 max-w-[680px]">
        <p className="font-mono uppercase text-accent-terra" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
          {SIANA_SERVICE.label}
        </p>
        <div className="mt-6 space-y-6">
          <p className="font-body text-ink text-[17px] leading-[1.75]">
            This is Siana's own service. The directory used to list it as Marketing Agency, next to practices and product makers. It is the studio's own offer, labeled here so a reader can tell it apart from the tools and the open calls.
          </p>
          <p className="font-body text-ink text-[17px] leading-[1.75]">
            Siana Marketing works with architecture, construction, and design practices on search: how a practice shows up when a client is looking for an architect. The offer, and how to start a conversation, is on the studio's own site.
          </p>
        </div>
        <p className="mt-8">
          <ExternalLink href={SIANA_SERVICE.externalUrl} label="Visit Siana Marketing, external">Visit Siana Marketing</ExternalLink>
        </p>
        <p className="mt-6 font-body text-ink text-[17px] leading-[1.75]">
          To write to Siana Architecture about a project, a correction, or this work, use the contact form.
        </p>
        <p className="mt-5 flex flex-wrap gap-6">
          <Link to="/contact" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Contact
          </Link>
          <Link to="/contact?reason=submit" className="font-mono uppercase text-ink border-b border-ink pb-0.5" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Submit a project
          </Link>
        </p>
      </article>
    </ForArchitectsShell>
  );
}
