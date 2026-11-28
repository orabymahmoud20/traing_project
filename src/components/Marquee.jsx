import { useLang } from "../i18n";
import { site } from "../data/portfolio";

const words = [
  "Instructional Design",
  "Game-Based Learning",
  "ICT Curriculum",
  "STEAM",
  "React",
  "Interactive Media",
  "Video",
  "Assessment",
];

export default function Marquee() {
  const { t } = useLang();
  const line = (
    <span className="marquee-group" aria-hidden="true">
      {words.map((w) => (
        <span key={w} className="marquee-item">
          {w}
          <i>✦</i>
        </span>
      ))}
    </span>
  );

  return (
    <div className="marquee" aria-label={t(site.about.title)}>
      <div className="marquee-track">
        {line}
        {line}
      </div>
    </div>
  );
}
