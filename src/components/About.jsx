import { site } from "../data/portfolio";
import { useLang } from "../i18n";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section about">
      <div className="about-grid">
        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="dot" />
              {t(site.about.eyebrow)}
            </p>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="section-title about-title">{t(site.about.title)}</h2>
          </Reveal>
          <Reveal delay={130}>
            <p className="about-body">{t(site.about.body)}</p>
          </Reveal>
        </div>

        <Reveal delay={120} className="about-side">
          {site.about.portrait && (
            <figure className="about-portrait">
              <img src={site.about.portrait} alt={site.about.name} loading="lazy" />
            </figure>
          )}
          <ul className="skill-list">
            {site.about.skills.map((skill, i) => (
              <li key={i}>
                <span className="skill-num mono">{String(i + 1).padStart(2, "0")}</span>
                {t(skill)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="process">
        {site.about.process.map((step, i) => (
          <Reveal key={step.num} delay={i * 90} className="process-step">
            <span className="process-num mono">{step.num}</span>
            <h3>{t(step.title)}</h3>
            <p>{t(step.body)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
