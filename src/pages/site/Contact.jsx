import { useState } from "react";
import { SITE } from "../../data/siteData";
import { Band } from "../../components/site/Bits";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState("Copy address");

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopyState("Copied");
    } catch {
      setCopyState("Couldn't copy, please select it");
    }
  };

  return (
    <>
      <Band title="Say hello">
        <p>A stuck app, a new project or a role on your team. Two sentences is plenty.</p>
      </Band>
      <div className="site-shell section grid gap-14 md:grid-cols-[1.6fr_1fr] md:gap-16">
        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="block font-semibold">
            Your name
            <input
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field"
            />
          </label>
          <label className="block font-semibold">
            What do you need?
            <textarea
              required
              rows={7}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field resize-y"
            />
          </label>
          <div>
            <button type="submit" className="btn">
              Open in my email app
            </button>
            <p className="mt-3 text-sm text-ink-muted">
              This writes the email for you. You send it from your own inbox.
            </p>
          </div>
        </form>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl">Or write directly</h2>
            <a href={`mailto:${SITE.email}`} className="link mt-2 inline-block break-all">
              {SITE.email}
            </a>
            <button type="button" onClick={copyEmail} aria-live="polite" className="mt-1 block py-2 text-sm text-ink-muted underline underline-offset-4 hover:text-ink">
              {copyState}
            </button>
          </div>
          <div>
            <h2 className="text-xl">Other ways</h2>
            <p className="mt-2">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="link">{SITE.phone}</a>
            </p>
            <p className="mt-2">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                Message me on LinkedIn
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
