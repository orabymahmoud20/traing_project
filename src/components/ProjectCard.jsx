import { site, typeMeta } from "../data/portfolio";
import { useLang } from "../i18n";

export default function ProjectCard({ project, index, onOpen }) {
  const { t } = useLang();
  const count = project.items.length;
  const types = [...new Set(project.items.map((i) => i.type))].slice(0, 4);

  return (
    <article className={`card ${index === 0 ? "card-feature" : ""}`} style={{ "--accent": project.accent }}>
      <button
        className="card-hit"
        onClick={onOpen}
        aria-label={`${project.name} — ${t(project.title)}`}
      />

      <div className={`card-cover${project.coverFit === "frame" ? " card-cover--frame" : ""}`}>
        {project.cover ? (
          <img src={project.cover} alt="" loading="lazy" />
        ) : (
          <>
            <span className="cover-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="cover-mesh" />
          </>
        )}
        <span className="cover-badge">
          {types.map((type) => (
            <span key={type} className="cover-type mono">
              {typeMeta[type]?.ext}
            </span>
          ))}
        </span>
      </div>

      <div className="card-body">
        <span className="card-cat">{t(project.category)}</span>
        <h3 className="card-name">{project.name}</h3>
        <p className="card-title-ar">{t(project.title)}</p>
        <p className="card-desc">{t(project.description)}</p>

        <ul className="card-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="card-foot">
          <span className="card-count mono">
            {String(count).padStart(2, "0")} {t(site.ui.items)}
          </span>
          <span className="card-cta">
            {t(site.ui.details)}
            <i>↗</i>
          </span>
        </div>
      </div>
    </article>
  );
}
