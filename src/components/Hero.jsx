import { motion } from "framer-motion";
import { site } from "../data/portfolio";
import { useLang } from "../i18n";

const EASE = [0.22, 0.61, 0.36, 1];

const lineUp = {
  hidden: { y: "115%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1.15, delay: 0.12 + i * 0.12, ease: EASE },
  }),
};

const fadeUp = (delay) => ({
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 1, delay, ease: EASE } },
});

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <motion.div className="hero-inner" initial="hidden" animate="show">
        <motion.p className="eyebrow" variants={fadeUp(0.1)}>
          <span className="dot" />
          {t(site.eyebrow)}
          <span className="sep">/</span>
          <span className="mono">{site.year}</span>
        </motion.p>

        <h1 className="hero-title">
          <span className="line">
            <motion.span custom={0} variants={lineUp}>
              Oraby
            </motion.span>
          </span>
          <span className="line">
            <motion.span custom={1} variants={lineUp} className="grad">
              Mahmoud
            </motion.span>
          </span>
        </h1>

        <motion.p className="hero-lead" variants={fadeUp(0.55)}>
          {t(site.tagline)}
        </motion.p>

        <motion.div className="hero-actions" variants={fadeUp(0.72)}>
          <a className="btn btn-solid" href="#work">
            {t(site.ctaPrimary)}
            <i className="btn-arrow">↗</i>
          </a>
          <a className="btn btn-ghost" href="#contact">
            {t(site.ctaSecondary)}
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="hero-foot" variants={fadeUp(0.95)} initial="hidden" animate="show">
        <span className="scroll-hint">
          <i />
          {t(site.scrollHint)}
        </span>
        <span className="mono hero-meta">CAIRO · EG</span>
      </motion.div>
    </section>
  );
}
