import { useEffect, useState } from "react";
import { site } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Nav() {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = site.nav
      .map((n) => document.getElementById(n.id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Oraby Mahmoud">
          <span className="brand-mark">OM</span>
          <span className="brand-name">Oraby Mahmoud</span>
        </a>

        <nav className="nav-links" aria-label="sections">
          {site.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : ""}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button className="lang" onClick={toggle} aria-label="Switch language">
            <span className={lang === "ar" ? "is-on" : ""}>ع</span>
            <i />
            <span className={lang === "en" ? "is-on" : ""}>EN</span>
          </button>
          <a className="nav-cta" href="#contact">
            {t({ ar: "تواصل", en: "Get in touch" })}
          </a>
          <button
            className={`burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={t(site.ui.menu)}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`sheet ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav>
          {site.nav.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${80 + i * 55}ms` }}
            >
              <span className="sheet-num">{String(i + 1).padStart(2, "0")}</span>
              {t(item.label)}
            </a>
          ))}
        </nav>
        <div className="sheet-foot">
          <a href="https://wa.me/201111023458">WhatsApp</a>
          <a href="https://github.com/orabymahmoud20">GitHub</a>
        </div>
      </div>
    </>
  );
}
