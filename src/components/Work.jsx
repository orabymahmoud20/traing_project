import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { site } from "../data/portfolio";
import { useLang } from "../i18n";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Work({ projects }) {
  const { t } = useLang();
  const [active, setActive] = useState(null);
  const last = projects.length - 1;

  return (
    <section id="work" className="section work">
      <div className="section-head">
        <Reveal>
          <p className="eyebrow">
            <span className="dot" />
            {t(site.work.eyebrow)}
          </p>
        </Reveal>
        <Reveal delay={70}>
          <h2 className="section-title">{t(site.work.title)}</h2>
        </Reveal>
        <Reveal delay={130}>
          <p className="section-sub">{t(site.work.sub)}</p>
        </Reveal>
      </div>

      <div className="work-grid">
        {projects.map((p, i) => (
          <Reveal
            key={p.id}
            delay={(i % 2) * 80}
            className={`cell ${i === 0 || i === last ? "cell-wide" : ""}`}
          >
            <ProjectCard project={p} index={i} onOpen={() => setActive(p)} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={60}>
        <p className="work-note">
          <span className="dot dot-dim" />
          {t(site.ui.note)}
        </p>
      </Reveal>

      <AnimatePresence>
        {active && (
          <ProjectModal key={active.id} project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
