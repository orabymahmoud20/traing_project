import { site } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="brand-mark small">OM</span>
        <p>
          <span className="mono" dir="ltr">© {site.year} Oraby Mahmoud</span>
          <span className="foot-sep">·</span>
          {t({ ar: "معرض أعمال", en: "Portfolio" })}
        </p>
        <a className="to-top" href="#top">
          {t(site.ui.backTop)}
          <i>↑</i>
        </a>
      </div>
    </footer>
  );
}
