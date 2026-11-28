import { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { getLenis } from "../lib/scroll";
import { site, typeMeta } from "../data/portfolio";
import { useLang } from "../i18n";

export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLang();
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, [onClose]);

  const groups = useMemo(() => {
    const map = new Map();
    project.items.forEach((item) => {
      const key = item.group ? t(item.group) : "";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
    });
    return [...map.entries()];
  }, [project, lang]);

  return (
    <motion.div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="modal"
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} — ${t(project.title)}`}
        style={{ "--accent": project.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} ref={closeRef} aria-label={t(site.ui.close)}>
          <span />
          <span />
        </button>

        <header className="modal-head">
          <span className="card-cat">{t(project.category)}</span>
          <h3 className="modal-name">{project.name}</h3>
          <p className="modal-title-ar">{t(project.title)}</p>
          <p className="modal-desc">{t(project.description)}</p>
          <ul className="card-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </header>

        <div className="modal-body">
          <p className="modal-label mono">{t(site.ui.contents)}</p>

          {groups.map(([group, items]) => (
            <div className="modal-group" key={group || "all"}>
              {group && <p className="group-name">{group}</p>}
              <ul className="item-list">
                {items.map((item) => {
                  const meta = typeMeta[item.type] || typeMeta.link;
                  const isDrive = (item.href || "").includes("drive.google.com") || (item.href || "").includes("docs.google.com");
                  return (
                    <li key={item.id} className={`item ${item.href ? "has-href" : ""} ${item.gallery ? "has-gallery" : ""}`}>
                      <div className="item-row">
                        <span className="item-icon mono">{meta.icon}</span>
                        <span className="item-text">
                          <span className="item-label">{t(item.label)}</span>
                          <span className="item-type mono">
                            {meta.ext} · {t(meta.label)}
                            {isDrive ? " · DRIVE" : ""}
                          </span>
                        </span>
                        {item.href ? (
                          <a
                            className="chip chip-live"
                            href={item.href}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {t(site.ui.open)}
                            <i>↗</i>
                          </a>
                        ) : item.gallery ? (
                          <span className="chip chip-count">
                            {item.gallery.length} {t({ ar: "صور", en: "images" })}
                          </span>
                        ) : (
                          <span className="chip chip-empty">{t(site.ui.addFile)}</span>
                        )}
                      </div>

                      {item.gallery && (
                        <div className="gallery">
                          {item.gallery.map((src) => (
                            <a key={src} href={src} target="_blank" rel="noreferrer noopener">
                              <img src={src} alt="" loading="lazy" />
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <footer className="modal-foot">
          <a className="btn btn-solid btn-sm" href="#contact" onClick={onClose}>
            {t({ ar: "اطلب الملفات", en: "Ask for the files" })}
            <i className="btn-arrow">↗</i>
          </a>
        </footer>
      </motion.div>
    </motion.div>
  );
}
