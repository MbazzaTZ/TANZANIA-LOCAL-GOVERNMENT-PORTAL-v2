import { createContext, useState, useContext, ReactNode } from "react";

const LangContext = createContext({
  lang: "sw",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<"sw" | "en">("sw");
  const toggleLang = () => setLang(lang === "sw" ? "en" : "sw");
  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
