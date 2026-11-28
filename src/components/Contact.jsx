import { contactLinks, site } from "../data/portfolio";
import { useLang } from "../i18n";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useLang();
  const links = contactLinks.filter((l) => l.href);

  return (
    <section id="contact" className="section contact">
      <div className="contact-glow" aria-hidden="true" />

      <div className="section-head contact-head">
        <Reveal>
          <p className="eyebrow">
            <span className="dot" />
            {t(site.contact.eyebrow)}
          </p>
        </Reveal>
        <Reveal delay={70}>
          <h2 className="section-title contact-title">{t(site.contact.title)}</h2>
        </Reveal>
        <Reveal delay={130}>
          <p className="section-sub">{t(site.contact.lead)}</p>
        </Reveal>
      </div>

      <div className="contact-grid">
        {links.map((link, i) => (
          <Reveal key={link.id} delay={i * 60}>
            <a
              className={`link-card ${link.primary ? "is-primary" : ""}`}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
            >
              <span className="link-label">{t(link.label)}</span>
              <span className="link-value" dir="ltr">
                {link.value}
              </span>
              <span className="link-arrow">↗</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
