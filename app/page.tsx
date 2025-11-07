"use client";

import { useMemo, useState } from "react";
import "./globals.css";

type LanguageCode = "sq" | "en" | "es" | "fr" | "de" | "it" | "tr";

const GREETINGS: Record<LanguageCode, { label: string; greeting: string }> = {
  sq: { label: "Shqip", greeting: "P?rsh?ndetje" },
  en: { label: "English", greeting: "Hello" },
  es: { label: "Espa?ol", greeting: "Hola" },
  fr: { label: "Fran?ais", greeting: "Bonjour" },
  de: { label: "Deutsch", greeting: "Hallo" },
  it: { label: "Italiano", greeting: "Ciao" },
  tr: { label: "T?rk?e", greeting: "Merhaba" }
};

export default function Page() {
  const [language, setLanguage] = useState<LanguageCode>("sq");
  const { greeting } = GREETINGS[language];

  const languageOptions = useMemo(
    () =>
      (Object.keys(GREETINGS) as LanguageCode[]).map((code) => ({
        code,
        label: GREETINGS[code].label
      })),
    []
  );

  return (
    <main className="container">
      <div className="card">
        <h1 className="title">{greeting} ??</h1>
        <p className="subtitle">
          Zgjidhni gjuh?n p?r ta par? p?rsh?ndetjen n? gjuh? t? ndryshme.
        </p>

        <div className="controls">
          <label htmlFor="language" className="label">
            Gjuha
          </label>
          <select
            id="language"
            className="select"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            aria-label="Zgjidhni gjuh?n"
          >
            {languageOptions.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid">
          {(Object.keys(GREETINGS) as LanguageCode[]).map((code) => (
            <div key={code} className={`pill ${code === language ? "active" : ""}`}>
              <span className="pill-code">{code.toUpperCase()}</span>
              <span className="pill-text">{GREETINGS[code].greeting}</span>
            </div>
          ))}
        </div>

        <footer className="footer">
          <span>
            Made with Next.js ? Default language: <strong>Shqip</strong>
          </span>
        </footer>
      </div>
    </main>
  );
}
