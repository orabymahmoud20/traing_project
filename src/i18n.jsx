import { createContext, useContext } from "react";

export const LangContext = createContext({
  lang: "ar",
  dir: "rtl",
  setLang: () => {},
  toggle: () => {},
  t: (v) => (typeof v === "string" ? v : v?.ar ?? ""),
});

export const useLang = () => useContext(LangContext);
