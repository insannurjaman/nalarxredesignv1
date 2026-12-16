import { useEffect, useRef, useState } from "react";
import type { BusinessCase } from "../lib/business-cases";
import { publicAsset } from "../lib/public-asset";
import { Icon } from "./Icon";
import { WorkspaceBar } from "./ProductPreview";
import { Stream } from "./stage/Stream";
import s from "./PilotPlan.module.css";

type Pair = readonly [string, string];

// Sample figures for the baseline and target bars. Replace with the real
// pilot numbers before this section ships.
const pilots: Record<
  string,
  {
    asset: string;
    today: Pair;
    target: Pair;
    todayDays: number;
    targetDays: number;
  }
> = {
  sales: {
    asset: "odoo",
    today: ["3 days", "3 hari"],
    target: ["1 day", "1 hari"],
    todayDays: 3,
    targetDays: 1,
  },
  finance: {
    asset: "accurate",
    today: ["5 days", "5 hari"],
    target: ["2 days", "2 hari"],
    todayDays: 5,
    targetDays: 2,
  },
  operations: {
    asset: "sap",
    today: ["4 days", "4 hari"],
    target: ["6 days", "6 hari"],
    todayDays: 4,
    targetDays: 6,
  },
};

const askWorkflows = {
  finance: {
    measure: [
      "Time to reconcile monthly gross profit",
      "Waktu rekonsiliasi laba kotor bulanan",
    ],
    inputs: [
      "Sales, returns and cost of goods sold",
      "Penjualan, retur, dan harga pokok",
    ],
    source: ["SAP, Odoo and Accurate", "SAP, Odoo, dan Accurate"],
    draft: [
      "Draft a July gross profit summary with links to the sales, returns and cost records.",
      "Siapkan ringkasan laba kotor Juli dengan rujukan ke catatan penjualan, retur, dan harga pokok.",
    ],
    trial: [
      "Compare how long Finance takes to produce and verify the gross profit summary.",
      "Bandingkan waktu yang dibutuhkan tim Keuangan untuk menyiapkan dan memverifikasi ringkasan laba kotor.",
    ],
  },
  sales: {
    measure: [
      "Time to explain a change in net sales",
      "Waktu untuk menjelaskan perubahan penjualan bersih",
    ],
    inputs: [
      "Net sales by month and channel",
      "Penjualan bersih per bulan dan kanal",
    ],
    source: ["Shopee and SAP", "Shopee dan SAP"],
    draft: [
      "Draft a July sales review that separates the retail and wholesale declines.",
      "Siapkan ringkasan penjualan Juli yang merinci penurunan di kanal ritel dan grosir.",
    ],
    trial: [
      "Compare how quickly Sales can identify which channel drove the decline.",
      "Bandingkan seberapa cepat tim Penjualan mengidentifikasi kanal yang paling berpengaruh pada penurunan.",
    ],
  },
  operations: {
    measure: [
      "Days of warning before a stockout",
      "Jarak peringatan sebelum stok habis",
    ],
    inputs: [
      "Stock, daily usage and expected deliveries",
      "Stok, pemakaian harian, dan jadwal kiriman",
    ],
    source: ["Odoo, SAP and Google Sheets", "Odoo, SAP, dan Google Sheets"],
    draft: [
      "Flag the two-day stock gap for Filter A and ask the warehouse manager to review the next delivery.",
      "Tandai risiko stok Filter A kosong dua hari dan minta kepala gudang meninjau jadwal kiriman berikutnya.",
    ],
    trial: [
      "Compare how far ahead the team can flag a stock gap with delivery dates included.",
      "Bandingkan seberapa dini tim dapat menandai risiko stok kosong dengan memperhitungkan jadwal kiriman.",
    ],
  },
} satisfies Record<
  BusinessCase["id"],
  {
    measure: Pair;
    inputs: Pair;
    source: Pair;
    draft: Pair;
    trial: Pair;
  }
>;

export default function PilotPlan({
  id,
  example,
  fromAsk,
}: {
  id: boolean;
  example: BusinessCase;
  fromAsk: boolean;
}) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [armed, setArmed] = useState(false);
  const [weeksArmed, setWeeksArmed] = useState(false);
  const [words, setWords] = useState(0);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const intro = useRef(false);
  const lang = id ? 1 : 0;
  const t = (en: string, bi: string) => (id ? bi : en);
  const pilot = pilots[example.id];
  const workflow = fromAsk ? askWorkflows[example.id] : example;
  const draft = workflow.draft[lang];
  const draftWords = draft.split(" ").length;
  const peak = Math.max(pilot.todayDays, pilot.targetDays);

  const steps = [
    {
      title: t("Pick a workflow", "Pilih alur kerja"),
      range: t("Week 1", "Minggu 1"),
      span: 1,
      label: t("Metric to agree on", "Metrik yang disepakati"),
      value: workflow.measure[lang],
      detail: t(
        "Capture a baseline before starting the pilot.",
        "Catat hasil saat ini sebelum pilot dimulai.",
      ),
      keep: t(
        "a baseline report the team agrees on.",
        "laporan baseline yang disepakati tim.",
      ),
      icon: "branch",
    },
    {
      title: t("Connect systems", "Hubungkan sistem"),
      range: t("Weeks 2-3", "Minggu 2-3"),
      span: 2,
      label: t("Data to prepare", "Data yang disiapkan"),
      value: workflow.inputs[lang],
      detail: t(
        "Agree on who can access the data and who reviews the drafts.",
        "Sepakati siapa yang boleh melihat data dan siapa yang meninjau draf.",
      ),
      keep: t(
        "a list of connected sources and who can see them.",
        "daftar sumber terhubung dan siapa yang boleh melihatnya.",
      ),
      icon: "data",
    },
    {
      title: t("Test with your team", "Uji bersama tim"),
      range: t("Weeks 4-8", "Minggu 4-8"),
      span: 5,
      label: t("What to review", "Yang ditinjau"),
      value: t("Agent drafts and pilot results", "Draf agen dan hasil pilot"),
      detail: workflow.trial[lang],
      keep: t(
        "the pilot results and the decision behind them.",
        "hasil pilot dan keputusan di baliknya.",
      ),
      icon: "check",
    },
  ] as const;
  const step = steps[active];

  useEffect(() => {
    const node = root.current;
    if (started || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    const node = root.current;
    if (!started || !node) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setArmed(false);
      setWeeksArmed(false);
      setWords(draftWords);
      return;
    }
    const first = !intro.current;
    setArmed(true);
    setWeeksArmed(first);
    setWords(active === 2 ? 0 : draftWords);
    let cancelled = false;
    let ctx: { revert(): void } | undefined;
    (async () => {
      try {
        const { gsap } = await import("gsap");
        if (cancelled) return;
        const proxy = { v: 0 };
        ctx = gsap.context(() => {
          const tl = gsap.timeline({
            onComplete: () => {
              setArmed(false);
              setWeeksArmed(false);
            },
          });
          if (first) {
            intro.current = true;
            tl.fromTo(
              "[data-seg]",
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.5,
                ease: "power2.out",
                stagger: 0.12,
                immediateRender: false,
              },
            );
            tl.fromTo(
              "[data-range]",
              { opacity: 0, y: 4 },
              {
                opacity: 1,
                y: 0,
                duration: 0.35,
                stagger: 0.06,
                immediateRender: false,
              },
              0.25,
            );
          }
          tl.fromTo(
            "[data-rise]",
            { opacity: 0, y: 6 },
            {
              opacity: 1,
              y: 0,
              duration: 0.36,
              stagger: 0.07,
              immediateRender: false,
            },
            first ? 0.12 : 0,
          );
          tl.fromTo(
            "[data-fill]",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.6,
              ease: "power2.out",
              stagger: 0.12,
              immediateRender: false,
            },
            first ? 0.22 : 0.12,
          );
          if (active === 2) {
            const draftDuration = draftWords * 0.045;
            tl.to(
              proxy,
              {
                v: draftWords,
                duration: draftDuration,
                ease: "none",
                onUpdate: () => setWords(Math.round(proxy.v)),
              },
              0.2,
            )
              .fromTo(
                "[data-handoff]",
                { scaleY: 0 },
                {
                  scaleY: 1,
                  duration: 0.25,
                  transformOrigin: "top",
                  ease: "power2.out",
                },
                draftDuration + 0.12,
              )
              .fromTo(
                "[data-review-decision]",
                { opacity: 0, y: 5 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.32,
                  ease: "power2.out",
                },
                draftDuration + 0.25,
              );
          }
        }, node);
      } catch {
        setArmed(false);
        setWeeksArmed(false);
        setWords(draftWords);
      }
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [started, active, example.id, lang, draftWords]);

  const move = (next: number) => {
    const index = (next + steps.length) % steps.length;
    setActive(index);
    tabs.current[index]?.focus();
  };

  return (
    <section
      id="pilot"
      className={"wrap " + s.pilot}
      aria-labelledby="pilot-title"
      tabIndex={-1}
      ref={root}
      data-armed={armed}
    >
      <header className={s.heading}>
        <div>
          <span className={s.eyebrow}>
            {id
              ? `Rencana pilot ${example.department[lang]}`
              : `Plan for the ${example.department[lang]} pilot`}
          </span>
          <h2 id="pilot-title">
            {id ? "Mulai dari" : "Start with"}{" "}
            <em>{id ? "satu divisi." : "one team."}</em>
          </h2>
        </div>
        <p>
          {id
            ? "Nalar biasanya merencanakan 4-8 minggu untuk menyiapkan divisi pertama."
            : "Nalar typically plans four to eight weeks to set up the first department."}
        </p>
      </header>

      <div className={s.weeks} data-armed={weeksArmed} aria-hidden>
        <div className={s.track}>
          {steps.map((item, index) => (
            <span
              key={item.icon}
              data-seg
              data-state={
                index === active ? "active" : index < active ? "done" : "todo"
              }
              style={{ gridColumn: `span ${item.span}` }}
            />
          ))}
        </div>
        <div className={s.ranges}>
          {steps.map((item, index) => (
            <span
              key={item.icon}
              data-range
              data-state={index === active ? "active" : "todo"}
              style={{ gridColumn: `span ${item.span}` }}
            >
              {item.range}
            </span>
          ))}
        </div>
      </div>

      <div className={s.plan}>
        <div
          className={s.steps}
          role="tablist"
          aria-orientation="vertical"
          aria-label={id ? "Tahapan pilot" : "Pilot steps"}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowRight")
              move(active + 1);
            else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
              move(active - 1);
            else if (event.key === "Home") move(0);
            else if (event.key === "End") move(steps.length - 1);
            else return;
            event.preventDefault();
          }}
        >
          {steps.map((item, index) => (
            <button
              key={item.icon}
              type="button"
              role="tab"
              id={`pilot-tab-${index}`}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              aria-selected={active === index}
              aria-controls="pilot-detail"
              tabIndex={active === index ? 0 : -1}
              data-reached={active >= index}
              onClick={() => setActive(index)}
            >
              <span className={s.marker}>
                <Icon name={item.icon} size={16} />
              </span>
              <span className={s.stepText}>
                {item.title}
                <small className={s.stepRange}>{item.range}</small>
              </span>
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </div>

        <div
          id="pilot-detail"
          className={s.detail}
          role="tabpanel"
          aria-labelledby={`pilot-tab-${active}`}
          tabIndex={0}
        >
          <div className={s.detailHead}>
            <WorkspaceBar
              label={
                id ? "Workspace · Contoh pilot" : "Workspace · Sample pilot"
              }
              detail={example.department[lang]}
            />
          </div>
          <div className={s.detailBody}>
            <span className={s.stepLine} data-rise>
              {id
                ? `Tahap ${active + 1} dari ${steps.length}`
                : `Step ${active + 1} of ${steps.length}`}
              {" · "}
              {step.title}
            </span>
            <span className={s.label} data-rise>
              {step.label}
            </span>
            <h3 data-rise>{step.value}</h3>

            {active === 0 && (
              <div className={s.rows}>
                <div className={s.row} data-rise>
                  <span>{t("Today", "Saat ini")}</span>
                  <strong>{pilot.today[lang]}</strong>
                  <i aria-hidden>
                    <b
                      data-fill
                      style={{ width: `${(pilot.todayDays / peak) * 100}%` }}
                    />
                  </i>
                </div>
                <div className={s.row} data-kind="target" data-rise>
                  <span>{t("Pilot target", "Target pilot")}</span>
                  <strong>{pilot.target[lang]}</strong>
                  <i aria-hidden>
                    <b
                      data-fill
                      style={{ width: `${(pilot.targetDays / peak) * 100}%` }}
                    />
                  </i>
                </div>
              </div>
            )}

            {active === 1 && (
              <ul className={s.sources}>
                <li data-rise>
                  <img
                    src={publicAsset(
                      fromAsk && example.id === "sales"
                        ? "/brand/shopee.svg"
                        : fromAsk && example.id === "operations"
                          ? "/brand/odoo.svg"
                          : `/brand/${pilot.asset}.svg`,
                    )}
                    alt=""
                    width={22}
                    height={16}
                  />
                  <span>{workflow.source[lang]}</span>
                  <small>{t("Read-only access", "Akses baca saja")}</small>
                </li>
                <li data-rise>
                  <Icon name="people" size={16} />
                  <span>{example.reviewer[lang]}</span>
                  <small>{t("Reviews drafts", "Meninjau draf")}</small>
                </li>
              </ul>
            )}

            {active === 2 && (
              <div className={s.review}>
                <div className={s.draft} data-rise>
                  <span className={s.draftHead}>
                    <Icon name="file" size={14} />
                    {t("Agent draft", "Draf agen")}
                  </span>
                  <p>
                    <span className={s.sr}>{draft}</span>
                    <span aria-hidden>
                      <Stream text={draft} count={words} />
                    </span>
                  </p>
                </div>
                <span className={s.connector} data-handoff aria-hidden />
                <div className={s.decision} data-review-decision>
                  <span>
                    {t("Decision at week 8", "Keputusan di minggu 8")}
                  </span>
                  <strong>
                    {t(
                      "Continue, adjust or stop",
                      "Lanjut, sesuaikan, atau hentikan",
                    )}
                  </strong>
                  <small>
                    {example.reviewer[lang]} {t("decides", "memutuskan")}
                  </small>
                </div>
              </div>
            )}

            <p className={s.note} data-rise>
              {step.detail}
            </p>
            <p className={s.keep} data-rise>
              <span>{t("You keep:", "Yang kamu dapat:")}</span> {step.keep}
            </p>
          </div>
          <div className={s.detailActions}>
            <a href="#use-cases" className="textlink">
              {id ? "Ganti skenario" : "Change use case"}{" "}
              <Icon name="arrow" size={15} />
            </a>
            {active < steps.length - 1 && (
              <button
                type="button"
                className={s.nextStep}
                onClick={() => setActive(active + 1)}
              >
                {id ? "Tahap berikutnya" : "Next stage"}{" "}
                <Icon name="arrow" size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
      <div className={s.actions}>
        <div className={s.artifact}>
          <span className={s.artifactIcon}>
            <Icon name="file" size={21} />
          </span>
          <div>
            <strong>
              {t("What you take into the pilot", "Bekal untuk memulai pilot")}
            </strong>
            <p>
              {t(
                "A baseline report, a list of approved data sources and a named reviewer.",
                "Laporan baseline, daftar sumber data yang disetujui, dan penanggung jawab peninjauan.",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
