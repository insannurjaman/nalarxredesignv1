"use client";
import { publicAsset } from "../lib/public-asset";
import Features from "./Features";
import Workers from "./Workers";
import BusinessCases from "./BusinessCases";
import PilotPlan from "./PilotPlan";
import { businessCases } from "../lib/business-cases";

import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import Platform from "./Platform";
import Artwork from "./Artwork";
import Briefing from "./Briefing";
import AskAnything from "./AskAnything";
import Sections, { FAQ } from "./Sections";
import ClosingCTA from "./ClosingCTA";
import s from "./Home.module.css";
export const site = "https://nalarx.com";
export default function Home() {
  const [id, setID] = useState(false),
    [dark, setDark] = useState(false),
    [menu, open] = useState(""),
    [reduced, reduce] = useState(true);
  const head = useRef<HTMLElement>(null);
  const [selectedCase, setSelectedCase] = useState(0);
  const [askPilot, setAskPilot] = useState(false);
  const selectCase = (index: number) => {
    setSelectedCase(index);
    setAskPilot(false);
  };
  const [cue, startStory] = useState<{ step: number; play: boolean } | null>(
    null,
  );
  const t = (en: string, bahasa: string) => (id ? bahasa : en);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => reduce(m.matches);
    update();
    m.addEventListener("change", update);
    setDark(document.documentElement.dataset.theme === "dark");
    try {
      if (localStorage.getItem("nalar-lang") === "id") {
        setID(true);
        document.documentElement.lang = "id";
      }
    } catch {}
    const close = (e: Event) => {
      if (!head.current?.contains(e.target as Node)) open("");
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        head.current
          ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
          ?.focus();
        open("");
      }
    };
    const revealHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      const disclosure = target?.closest("details[data-explorer]");
      if (disclosure instanceof HTMLDetailsElement && !disclosure.open) {
        disclosure.open = true;
        target?.scrollIntoView({ block: "start" });
      }
    };
    revealHash();
    window.addEventListener("hashchange", revealHash);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      m.removeEventListener("change", update);
      window.removeEventListener("hashchange", revealHash);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const language = () => {
    const lang = id ? "en" : "id";
    setID(!id);
    document.documentElement.lang = lang;
    open("");
    try {
      localStorage.setItem("nalar-lang", lang);
    } catch {}
  };
  const theme = () => {
    const value = dark ? "light" : "dark";
    setDark(!dark);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("nalar-theme", value);
    } catch {}
  };
  const betaUrl = site + "/beta";
  const logo = (
    <a
      href="#home"
      className={s.logo}
      aria-label={t("Nalar home", "Beranda Nalar")}
      onClick={() => open("")}
    >
      <span />
    </a>
  );
  const cta = (
    <a className="primary" href={betaUrl}>
      {t("Join the beta waitlist", "Daftar akses beta")}
      <Icon name="out" size={16} />
    </a>
  );
  const product = [
    ["Brain, Workers & Vault", "#how-it-works"],
    [t("Morning briefing", "Ringkasan pagi"), "#briefing"],
    [t("Ask anything", "Tanya apa saja"), "#ask"],
    [t("Meet the agents", "Kenali agen"), "#meet-agents"],
    [t("Explore features", "Jelajahi fitur"), "#features"],
    [t("Platform overview", "Platform"), site + "/platform"],
  ];
  const links = [
    [t("Use cases", "Skenario bisnis"), "#use-cases"],
    [t("Security", "Keamanan"), "#enterprise"],
    ["FAQ", "#faq"],
  ];
  const resources = [
    [t("Journal", "Jurnal"), site + "/blog" + (id ? "/id" : "")],
    [t("Business cases", "Contoh penerapan"), site + "/case"],
  ];
  const navlink = ([name, url]: string[]) => (
    <a
      key={url}
      href={url}
      onClick={() => {
        if (url.startsWith("#")) {
          const details = document
            .getElementById(url.slice(1))
            ?.closest("details[data-explorer]");
          if (details instanceof HTMLDetailsElement) details.open = true;
        }
        open("");
      }}
    >
      {name}
      {url.startsWith("https") && <Icon name="out" size={14} />}
    </a>
  );
  const drop = (key: string, label: string, list: string[][]) => (
    <div className={s.drop}>
      <button
        aria-expanded={menu === key}
        onClick={() => open(menu === key ? "" : key)}
      >
        {label}
        <Icon name="down" size={14} />
      </button>
      {menu === key && <div className={s.pop}>{list.map(navlink)}</div>}
    </div>
  );
  return (
    <div id="home">
      <a href="#main-content" className={s.skip}>
        {t("Skip to content", "Ke konten utama")}
      </a>
      <header ref={head} className={s.header}>
        <div className={"wrap " + s.bar}>
          {logo}
          <nav className={s.nav} aria-label={t("Main", "Utama")}>
            {drop("product", t("Product", "Produk"), product)}
            {links.slice(0, 2).map(navlink)}
            {drop("resources", t("Resources", "Referensi"), [
              ...resources,
              links[2],
            ])}
          </nav>
          <div className={s.tools}>
            <button
              className={s.lang}
              aria-label={t(
                "EN: Switch to Bahasa Indonesia",
                "ID: Ganti ke English",
              )}
              onClick={language}
            >
              <Icon name="globe" size={16} />
              {id ? "ID" : "EN"}
            </button>
            <button
              className={s.theme}
              aria-label={
                dark
                  ? t("Light mode", "Mode terang")
                  : t("Dark mode", "Mode gelap")
              }
              onClick={theme}
            >
              <Icon name={dark ? "sun" : "moon"} size={19} />
            </button>
            {cta}
            <button
              className={s.burger}
              aria-expanded={menu === "mobile"}
              aria-label="Menu"
              onClick={() => open(menu === "mobile" ? "" : "mobile")}
            >
              <Icon name={menu === "mobile" ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
        {menu === "mobile" && (
          <nav className={s.mobile}>
            {[...product, ...links, ...resources].map(navlink)}
            {cta}
          </nav>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className={"wrap " + s.hero} id="product">
          <div className={s.copy}>
            <h1>
              {t("AI agents for", "Agen AI untuk")}
              <br />
              <em>{t("every department.", "setiap divisi.")}</em>
            </h1>
            <p>
              {t(
                "Nalar reads your stock, sales, and finance records, flags what needs attention, and drafts the next move for your team to approve.",
                "Nalar membaca catatan stok, penjualan, dan keuangan Anda, menandai yang perlu perhatian, dan merancang langkah berikutnya untuk disetujui tim Anda.",
              )}
            </p>
            <div className={s.actions}>
              {cta}
              <a
                className={s.watch}
                href="#how-it-works"
                onClick={() => startStory({ step: 0, play: true })}
              >
                {t("See agents in action", "Lihat agen bekerja")}
              </a>
            </div>
            <small className={s.betaNote}>
              {t(
                "The Nalar team reviews your request and follows up about your first use case.",
                "Tim Nalar akan meninjau pendaftaran dan menghubungi Anda untuk membahas kebutuhan pertama.",
              )}
            </small>
          </div>
          <ul className={s.trust}>
            <li>
              <Icon name="shield" size={16} />
              <span>{t("Private deployment", "Infrastruktur privat")}</span>
              <span>{t("Private hosting", "Server privat")}</span>
            </li>
            <li>
              <Icon name="lock" size={16} />
              <span>{t("Role-based access", "Hak akses per peran")}</span>
              <span>{t("Access rules", "Hak akses")}</span>
            </li>
            <li>
              <Icon name="file" size={16} />
              <span>{t("Audit trail", "Riwayat audit")}</span>
              <span>{t("Audit trail", "Log audit")}</span>
            </li>
          </ul>
          <Artwork
            onChoose={(step) => startStory({ step, play: false })}
            id={id}
            dark={dark}
            reduced={reduced}
          />
        </section>
        <BusinessCases
          id={id}
          dark={dark}
          reduced={reduced}
          selected={selectedCase}
          onSelect={selectCase}
        />
        <AskAnything
          id={id}
          dark={dark}
          reduced={reduced}
          onPilot={(team) => {
            const index = businessCases.findIndex(
              (example) => example.id === team,
            );
            if (index < 0) return;
            setSelectedCase(index);
            setAskPilot(true);
          }}
        />
        <Platform cue={cue} id={id} reduced={reduced} />
        <div className={s.integrations}>
          <div className={"wrap " + s.stack}>
            <p>
              {t("Brain connects to", "Brain terhubung ke")} <br />
              {t("the tools you use", "aplikasi kerja Anda")}
            </p>
            <div>
              {[
                "SAP",
                "odoo",
                "WhatsApp",
                "Accurate",
                "Tokopedia",
                "Shopee",
              ].map((name) => (
                <img
                  width="110"
                  height="34"
                  alt={name}
                  key={name}
                  src={publicAsset(`/brand/${name.toLowerCase()}.svg`)}
                />
              ))}
            </div>
            <a
              className={"textlink " + s.stackLink}
              href="#how-it-works"
              onClick={() => startStory({ step: 0, play: false })}
            >
              {t("See how data flows", "Lihat alur data")}{" "}
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
        <Briefing id={id} reduced={reduced} />
        <section
          className={"wrap " + s.explorer}
          aria-labelledby="explorer-title"
        >
          <h2 id="explorer-title">
            {t("Explore", "Jelajahi")} <em>Nalar.</em>
          </h2>
          {[
            [
              t("Meet the Workers", "Kenali Workers"),
              t("12 agents", "12 agen"),
              <Workers
                id={id}
                dark={dark}
                reduced={reduced}
                betaUrl={betaUrl}
              />,
            ],
            [
              t("Explore product features", "Jelajahi fitur produk"),
              t("7 product views", "7 fitur produk"),
              <Features id={id} dark={dark} reduced={reduced} />,
            ],
          ].map(([title, label, demo], i) => (
            <details key={i} data-explorer>
              <summary>
                <span>{title}</span>
                <small>{label}</small>
                <Icon name="plus" size={21} />
              </summary>
              {demo}
            </details>
          ))}
        </section>
        <Sections id={id} dark={dark} reduced={reduced} />
        <PilotPlan
          key={businessCases[selectedCase].id + (askPilot ? "-ask" : "-case")}
          id={id}
          example={businessCases[selectedCase]}
          fromAsk={askPilot}
        />
        <FAQ id={id} />
        <ClosingCTA id={id} betaUrl={betaUrl} />
      </main>
      <footer className={s.footer}>
        <div className="wrap">
          <div className={s.footnav}>
            {logo}
            <div id="journal">
              {[product[4], ...resources, links[2]].map(navlink)}
            </div>
            <a href="mailto:hello@nalarx.com">
              hello@nalarx.com
              <Icon name="out" size={15} />
            </a>
          </div>
          <div className={s.legal}>
            <span>© 2026 PT Nalar Teknologi Nusantara</span>
            <a href={site + "/privacy"}>{t("Privacy", "Privasi")}</a>
            <a href={site + "/terms"}>{t("Terms", "Ketentuan")}</a>
            <a href="#home" aria-label={t("Back to top", "Kembali ke atas")}>
              <Icon name="up" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
