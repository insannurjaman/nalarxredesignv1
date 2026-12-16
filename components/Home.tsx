"use client";
import { publicAsset } from "../lib/public-asset";
import Features from "./Features";
import Workers from "./Workers";
import { agents } from "./agents";

import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import Platform from "./Platform";
import Artwork from "./Artwork";
import Briefing from "./Briefing";
import AskAnything from "./AskAnything";
import Sections from "./Sections";
import s from "./Home.module.css";
export const site = "https://nalarx.com";
export default function Home() {
  const [id, setID] = useState(false),
    [dark, setDark] = useState(false),
    [menu, open] = useState(""),
    [reduced, reduce] = useState(true);
  const modal = useRef<HTMLDialogElement>(null);
  const head = useRef<HTMLElement>(null);
  const [cue, startStory] = useState<{ step: number; play: boolean } | null>(
    null,
  );
  const [workflow, choose] = useState(0);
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
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      m.removeEventListener("change", update);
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
  const demo = t("Request a demo", "Minta demo");
  const launch = (i = 0) => {
    choose(i);
    open("");
    modal.current?.showModal();
  };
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
    <button className="primary" onClick={() => launch()}>
      {demo}
      <Icon name="out" size={16} />
    </button>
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
    [t("Use cases", "Studi kasus"), "#industries"],
    [t("Security", "Keamanan"), "#enterprise"],
    ["FAQ", "#faq"],
  ];
  const resources = [
    [t("Journal", "Jurnal"), site + "/blog" + (id ? "/id" : "")],
    [t("Business cases", "Contoh penerapan"), site + "/case"],
  ];
  const navlink = ([name, url]: string[]) => (
    <a key={url} href={url} onClick={() => open("")}>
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
  const topics = [
    t("Executive briefing", "Ringkasan direksi"),
    ...agents.map((agent) => agent.name[id ? 1 : 0]),
  ];
  const promises = [
    t(
      "Review sales, receivables and stock in one morning briefing.",
      "Lihat penjualan, tagihan, dan stok dalam satu ringkasan.",
    ),
    ...agents.map((agent) => agent.job[id ? 1 : 0]),
  ];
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
                "EN — Switch to Bahasa Indonesia",
                "ID — Ganti ke English",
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
                "Nalar connects to your business systems, spots problems, and prepares the next action for your team to approve.",
                "Nalar terhubung ke sistem perusahaan Anda, mendeteksi masalah, dan menyiapkan tindak lanjut untuk disetujui tim Anda.",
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
          </div>
        </div>
        <Briefing id={id} reduced={reduced} />
        <AskAnything id={id} dark={dark} reduced={reduced} />
        <Workers id={id} dark={dark} reduced={reduced} launch={launch} />
        <Features id={id} dark={dark} reduced={reduced} />
        <Sections id={id} dark={dark} reduced={reduced} />
      </main>
      <footer className={s.footer}>
        <div className="wrap">
          <div className={s.end}>
            <h2>
              {t("Start with", "Mulai dari")}{" "}
              <em>{t("one team.", "satu tim.")}</em>
            </h2>
            {cta}
          </div>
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
      <dialog
        ref={modal}
        aria-labelledby="dialog-title"
        className={s.modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <button
            className={s.close}
            aria-label={t("Close", "Tutup")}
            onClick={() => modal.current?.close()}
          >
            <Icon name="close" size={22} />
          </button>
          <h2 id="dialog-title">{demo}</h2>
          <p>
            {t(
              "Nalar is in closed beta. Choose a workflow to preview what a demo could cover.",
              "Nalar dalam tahap beta tertutup. Pilih alur kerja untuk melihat gambaran demo.",
            )}
          </p>
          <label>
            {t("Your workflow", "Alur kerja Anda")}
            <select value={workflow} onChange={(e) => choose(+e.target.value)}>
              {topics.map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <p aria-live="polite">{promises[workflow]}</p>
          <a href={site + "/beta"} className="primary">
            {t("Join the waitlist", "Daftar antrean")}
            <Icon name="out" />
          </a>
          <small>
            {t(
              "Preview only. Continue to nalarx.com to sign up.",
              "Hanya pratinjau. Lanjut ke nalarx.com untuk mendaftar.",
            )}
          </small>
        </div>
      </dialog>
    </div>
  );
}
