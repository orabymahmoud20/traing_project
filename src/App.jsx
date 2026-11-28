import { useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { LangContext } from "./i18n";
import { setLenis } from "./lib/scroll";
import { projects } from "./data/portfolio";
import Background from "./components/Background";
import SeaLayer from "./components/SeaLayer";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Work from "./components/Work";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState("ar");
  const dir = lang === "ar" ? "rtl" : "ltr";
  const lenisRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  // تمرير ناعم بـ Lenis — بيتقفل على الموبايل (لمس) ولو المستخدم مفعّل تقليل الحركة
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (calm || touch) return;

    const lenis = new Lenis({ duration: 1.05, wheelMultiplier: 1, smoothWheel: true });
    lenisRef.current = lenis;
    setLenis(lenis);

    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { duration: 1.15 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const value = useMemo(
    () => ({
      lang,
      dir,
      setLang,
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
      t: (v) => (typeof v === "string" ? v : v?.[lang] ?? v?.ar ?? ""),
    }),
    [lang, dir]
  );

  return (
    <LangContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        <Background />
        <SeaLayer />
        <ScrollProgress />
        <Nav />
        <main id="top">
          <Hero />
          <Marquee />
          <Work projects={projects} />
          <About />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LangContext.Provider>
  );
}
