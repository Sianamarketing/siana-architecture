import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import SEO from "@/components/site/SEO";
import EditorialButton from "@/components/site/EditorialButton";
import { CONTACT_REASONS, reasonFromSearch, type ContactReason } from "@/lib/contactForm";

const fieldClass =
  "mt-2 w-full border border-ink/15 bg-paper px-3 py-2.5 font-body text-ink text-[16px] outline-none focus-visible:border-ink";
const labelClass = "block font-mono uppercase text-ink";
const labelStyle = { fontSize: 12, letterSpacing: "0.14em" } as const;

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [params] = useSearchParams();
  const initialReason = reasonFromSearch(params.get("reason"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studio, setStudio] = useState("");
  const [reason, setReason] = useState<ContactReason | "">(initialReason);
  const [projectName, setProjectName] = useState("");
  const [projectCity, setProjectCity] = useState("");
  const [message, setMessage] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [rights, setRights] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "sent") window.scrollTo(0, 0);
  }, [status]);

  const submittingProject = reason === "submit";
  const intro = useMemo(() => {
    if (submittingProject) {
      return "Send the project name, the city, and a link to photographs or drawings. We will reply by email.";
    }
    return "Write to us about a project, a correction, or a partnership. We read every message and reply by email.";
  }, [submittingProject]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          studio,
          reason,
          project_name: projectName,
          project_city: projectCity,
          message,
          media_url: mediaUrl,
          rights_confirmed: rights,
          company_website: honeypot,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setError(payload?.error || "We could not send your message. Please try again in a few minutes.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("We could not send your message. Please try again in a few minutes.");
    }
  };

  return (
    <SiteLayout>
      <SEO
        title="Contact - Siana Architecture"
        description="Write to Siana Architecture to submit a project, request a correction, or ask about press and partnerships."
        canonical="https://sianaarchitecture.com/contact"
      />
      <div className="vogue-titles home-paper pb-20" style={{ paddingTop: 76 }}>
        <div className="mx-auto max-w-[680px] px-6 lg:px-10 py-8 lg:py-12">
          <p className="font-mono uppercase text-accent-terra" style={{ fontSize: 12, letterSpacing: "0.14em" }}>
            Contact
          </p>
          <h1 className="mt-4 text-ink" style={{ fontWeight: 400, fontSize: "clamp(2.2rem, 4vw, 3.4rem)", lineHeight: 1.08 }}>
            Write to us
          </h1>
          <p className="mt-4 font-body text-ink-soft text-[16px] leading-relaxed">{intro}</p>

          {status === "sent" ? (
            <p className="mt-10 font-body text-ink text-[17px] leading-[1.75]" role="status">
              Thank you. We received your message and will reply by email.
            </p>
          ) : (
            <form className="mt-10 space-y-6" onSubmit={onSubmit} noValidate>
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor="contact-name" className={labelClass} style={labelStyle}>Name</label>
                <input id="contact-name" name="name" required autoComplete="name" className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass} style={labelStyle}>Email</label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" className={fieldClass} value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>

              <div>
                <label htmlFor="contact-studio" className={labelClass} style={labelStyle}>Studio or company (optional)</label>
                <input id="contact-studio" name="studio" autoComplete="organization" className={fieldClass} value={studio} onChange={(event) => setStudio(event.target.value)} />
              </div>

              <div>
                <label htmlFor="contact-reason" className={labelClass} style={labelStyle}>Reason</label>
                <select
                  id="contact-reason"
                  name="reason"
                  required
                  className={fieldClass}
                  value={reason}
                  onChange={(event) => setReason(event.target.value as ContactReason | "")}
                >
                  <option value="">Choose a reason</option>
                  {CONTACT_REASONS.map((item) => (
                    <option key={item.value} value={item.value}>{item.label}</option>
                  ))}
                </select>
              </div>

              {submittingProject && (
                <>
                  <div>
                    <label htmlFor="contact-project" className={labelClass} style={labelStyle}>Project name</label>
                    <input id="contact-project" name="project_name" required className={fieldClass} value={projectName} onChange={(event) => setProjectName(event.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className={labelClass} style={labelStyle}>City</label>
                    <input id="contact-city" name="project_city" required className={fieldClass} value={projectCity} onChange={(event) => setProjectCity(event.target.value)} />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="contact-message" className={labelClass} style={labelStyle}>Message</label>
                <textarea id="contact-message" name="message" required rows={7} className={fieldClass} value={message} onChange={(event) => setMessage(event.target.value)} />
              </div>

              <div>
                <label htmlFor="contact-media" className={labelClass} style={labelStyle}>Link to photos or drawings (optional)</label>
                <input
                  id="contact-media"
                  name="media_url"
                  type="url"
                  inputMode="url"
                  placeholder="Dropbox, WeTransfer, or Drive"
                  className={fieldClass}
                  value={mediaUrl}
                  onChange={(event) => setMediaUrl(event.target.value)}
                />
              </div>

              {submittingProject && (
                <label className="flex items-start gap-3 font-body text-ink text-[15px] leading-relaxed">
                  <input
                    type="checkbox"
                    name="rights_confirmed"
                    required
                    checked={rights}
                    onChange={(event) => setRights(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-[hsl(var(--ink))]"
                  />
                  <span>I confirm that I hold the rights to share these images, and that they may be published with credit.</span>
                </label>
              )}

              {status === "error" && (
                <p className="font-body text-ink text-[15px] leading-relaxed" role="alert">{error}</p>
              )}

              <EditorialButton type="submit" arrow disabled={status === "sending"}>
                {status === "sending" ? "Sending" : "Send message"}
              </EditorialButton>
            </form>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
