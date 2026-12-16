import { Fragment, useEffect, useRef, useState } from "react";
import { publicAsset } from "../lib/public-asset";
import { plate } from "../lib/portraits";
import { Icon } from "./Icon";
import ParticleArt from "./ParticleArt";
import { WorkspaceFrame } from "./ProductPreview";
import { Roll } from "./stage/Roll";
import { Stream } from "./stage/Stream";
import s from "./AskAnything.module.css";

type Pair = readonly [string, string];
type Source = {
  name: string;
  asset: string;
  label: Pair;
  value: Pair;
  record: Pair;
  share?: number;
};
type Turn = {
  question: Pair;
  label: Pair;
  figure: Pair;
  prefix: string;
  unit: Pair;
  zero: string;
  note: Pair;
  cover?: { days: number; delivery: number; scale: number };
  sources: Source[];
  total: Pair;
};

const scenarios: { team: Pair; turns: Turn[] }[] = [
  {
    team: ["Finance", "Keuangan"],
    turns: [
      {
        question: [
          "What was our gross profit in July?",
          "Berapa laba kotor kita di Juli?",
        ],
        label: ["July gross profit", "Laba kotor Juli"],
        figure: ["1.84", "1,84"],
        prefix: "Rp",
        unit: ["billion", "miliar"],
        zero: "0",
        note: [
          "A 22.3% margin on Rp8.25 billion in net sales.",
          "Margin 22,3% dari penjualan bersih Rp8,25 miliar.",
        ],
        sources: [
          {
            name: "SAP",
            asset: "sap",
            label: ["Sales after discounts", "Penjualan setelah diskon"],
            value: ["Rp8.50 billion", "Rp8,50 miliar"],
            record: ["Sales ledger · July 2026", "Buku penjualan · Juli 2026"],
          },
          {
            name: "Odoo",
            asset: "odoo",
            label: ["Sales returns", "Retur penjualan"],
            value: ["−Rp250 million", "−Rp250 juta"],
            record: ["Return orders · July 2026", "Pesanan retur · Juli 2026"],
          },
          {
            name: "Accurate",
            asset: "accurate",
            label: ["Cost of goods sold", "Harga pokok penjualan"],
            value: ["−Rp6.41 billion", "−Rp6,41 miliar"],
            record: ["Cost of goods · July 2026", "Harga pokok · Juli 2026"],
          },
        ],
        total: ["Rp1.84 billion", "Rp1,84 miliar"],
      },
      {
        question: [
          "Which channel earned the most?",
          "Kanal mana yang menyumbang laba terbesar?",
        ],
        label: ["Retail gross profit", "Laba kotor ritel"],
        figure: ["0.92", "0,92"],
        prefix: "Rp",
        unit: ["billion", "miliar"],
        zero: "0",
        note: [
          "Retail earned half of July's gross profit.",
          "Ritel menyumbang separuh laba kotor Juli.",
        ],
        sources: [
          {
            name: "SAP",
            asset: "sap",
            label: ["Retail", "Ritel"],
            value: ["Rp0.92 billion", "Rp0,92 miliar"],
            record: ["Sales ledger · July 2026", "Buku penjualan · Juli 2026"],
            share: 0.5,
          },
          {
            name: "Odoo",
            asset: "odoo",
            label: ["Wholesale", "Grosir"],
            value: ["Rp0.61 billion", "Rp0,61 miliar"],
            record: [
              "Wholesale orders · July 2026",
              "Pesanan grosir · Juli 2026",
            ],
            share: 0.33,
          },
          {
            name: "Accurate",
            asset: "accurate",
            label: ["Export", "Ekspor"],
            value: ["Rp0.31 billion", "Rp0,31 miliar"],
            record: [
              "Export invoices · July 2026",
              "Faktur ekspor · Juli 2026",
            ],
            share: 0.17,
          },
        ],
        total: ["Rp1.84 billion", "Rp1,84 miliar"],
      },
    ],
  },
  {
    team: ["Sales", "Penjualan"],
    turns: [
      {
        question: [
          "Why did sales fall in July?",
          "Kenapa penjualan turun di Juli?",
        ],
        label: ["Net sales vs. June", "Penjualan bersih vs. Juni"],
        figure: ["8.3", "8,3"],
        prefix: "−",
        unit: ["%", "%"],
        zero: "0",
        note: [
          "Retail fell by Rp600 million, accounting for 80% of the decline.",
          "Ritel turun Rp600 juta dan menyumbang 80% dari penurunan.",
        ],
        sources: [
          {
            name: "Shopee",
            asset: "shopee",
            label: ["Retail sales change", "Perubahan penjualan ritel"],
            value: ["−Rp600 million", "−Rp600 juta"],
            record: [
              "Store orders · June to July",
              "Pesanan toko · Juni ke Juli",
            ],
            share: 0.8,
          },
          {
            name: "SAP",
            asset: "sap",
            label: ["Wholesale sales change", "Perubahan penjualan grosir"],
            value: ["−Rp150 million", "−Rp150 juta"],
            record: [
              "Wholesale invoices · June to July",
              "Faktur grosir · Juni ke Juli",
            ],
            share: 0.2,
          },
        ],
        total: ["−Rp750 million", "−Rp750 juta"],
      },
      {
        question: [
          "Which stores drove the retail drop?",
          "Toko mana yang paling menurunkan penjualan ritel?",
        ],
        label: ["Retail decline by store", "Penurunan ritel per toko"],
        figure: ["75", "75"],
        prefix: "",
        unit: ["%", "%"],
        zero: "0",
        note: [
          "Bekasi and Surabaya account for Rp450 million of the Rp600 million retail decline.",
          "Bekasi dan Surabaya menyumbang Rp450 juta dari penurunan ritel Rp600 juta.",
        ],
        sources: [
          {
            name: "Shopee",
            asset: "shopee",
            label: ["Bekasi store", "Toko Bekasi"],
            value: ["−Rp240 million", "−Rp240 juta"],
            record: [
              "Store orders · June to July",
              "Pesanan toko · Juni ke Juli",
            ],
            share: 0.4,
          },
          {
            name: "Shopee",
            asset: "shopee",
            label: ["Surabaya store", "Toko Surabaya"],
            value: ["−Rp210 million", "−Rp210 juta"],
            record: [
              "Store orders · June to July",
              "Pesanan toko · Juni ke Juli",
            ],
            share: 0.35,
          },
          {
            name: "Shopee",
            asset: "shopee",
            label: ["Other stores", "Toko lainnya"],
            value: ["−Rp150 million", "−Rp150 juta"],
            record: [
              "Store orders · June to July",
              "Pesanan toko · Juni ke Juli",
            ],
            share: 0.25,
          },
        ],
        total: ["−Rp600 million", "−Rp600 juta"],
      },
    ],
  },
  {
    team: ["Operations", "Operasional"],
    turns: [
      {
        question: [
          "Which product could run out first?",
          "Produk mana yang paling cepat habis?",
        ],
        label: ["Filter A · stock coverage", "Filter A · perkiraan stok cukup"],
        figure: ["3", "3"],
        prefix: "",
        unit: ["days", "hari"],
        zero: "0",
        note: [
          "60 units on hand at 20 units a day. The next delivery is due in 5 days.",
          "Stok 60 unit dengan pemakaian 20 unit per hari. Kiriman berikutnya tiba dalam 5 hari.",
        ],
        cover: { days: 3, delivery: 5, scale: 6 },
        sources: [
          {
            name: "Odoo",
            asset: "odoo",
            label: ["Available stock", "Stok tersedia"],
            value: ["60 units", "60 unit"],
            record: ["Warehouse stock · today", "Stok gudang · hari ini"],
          },
          {
            name: "SAP",
            asset: "sap",
            label: ["Next delivery", "Kiriman berikutnya"],
            value: ["In 5 days", "Dalam 5 hari"],
            record: ["Purchase orders · open", "Pesanan pembelian · terbuka"],
          },
          {
            name: "Google Sheets",
            asset: "sheets",
            label: ["Average daily usage", "Rata-rata pemakaian harian"],
            value: ["20 units", "20 unit"],
            record: ["Usage log · last 30 days", "Catatan pemakaian · 30 hari"],
          },
        ],
        total: ["2 days without stock", "2 hari tanpa stok"],
      },
      {
        question: [
          "Can Surabaya cover the gap?",
          "Bisakah Surabaya menutup kekurangannya?",
        ],
        label: ["Transfer from Surabaya", "Transfer dari Surabaya"],
        figure: ["120", "120"],
        prefix: "",
        unit: ["units", "unit"],
        zero: "0",
        note: [
          "Surabaya holds 280 units and uses 20 a day. A 120-unit transfer leaves 8 days there and gives Bekasi 9. A manager approves it first.",
          "Surabaya memiliki 280 unit dan memakai 20 unit per hari. Transfer 120 unit menyisakan 8 hari di sana dan 9 hari di Bekasi. Manajer menyetujuinya terlebih dahulu.",
        ],
        sources: [
          {
            name: "Odoo",
            asset: "odoo",
            label: [
              "Bekasi stock after transfer",
              "Stok Bekasi setelah transfer",
            ],
            value: ["180 units · 9 days", "180 unit · 9 hari"],
            record: ["Warehouse stock · today", "Stok gudang · hari ini"],
            share: 0.64,
          },
          {
            name: "Odoo",
            asset: "odoo",
            label: [
              "Surabaya stock after transfer",
              "Stok Surabaya setelah transfer",
            ],
            value: ["160 units · 8 days", "160 unit · 8 hari"],
            record: ["Warehouse stock · today", "Stok gudang · hari ini"],
            share: 0.57,
          },
          {
            name: "Google Sheets",
            asset: "sheets",
            label: ["Average daily usage", "Rata-rata pemakaian harian"],
            value: ["20 units", "20 unit"],
            record: ["Usage log · last 30 days", "Catatan pemakaian · 30 hari"],
          },
        ],
        total: ["120 units to transfer", "120 unit untuk ditransfer"],
      },
    ],
  },
];

type Phase = {
  q: number;
  read: number;
  answered: boolean;
  note: number;
  sources: boolean;
  follow: boolean;
};

const pilotTeams = ["finance", "sales", "operations"] as const;

export default function AskAnything({
  id,
  dark,
  reduced,
  onPilot,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
  onPilot: (team: (typeof pilotTeams)[number]) => void;
}) {
  const lang = Number(id);
  const t = (en: string, bi: string) => (id ? bi : en);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const currentQuestion = useRef<HTMLParagraphElement>(null);
  const timeline = useRef<{ pause(): void; resume(): void } | null>(null);
  const exit = useRef(0);
  const language = useRef(lang);
  const [selection, setSelection] = useState(0);
  const [turn, setTurn] = useState(0);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<Phase>({
    q: 0,
    read: -1,
    answered: false,
    note: 0,
    sources: false,
    follow: false,
  });
  const [showSources, setShowSources] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const scenario = scenarios[selection];
  const current = scenario.turns[turn];
  const financeFollowUp = selection === 0 && turn === 1;
  const groups = current.sources.reduce<
    { asset: string; name: string; first: number; last: number }[]
  >((list, source, index) => {
    const open = list[list.length - 1];
    if (open && open.asset === source.asset) open.last = index;
    else
      list.push({
        asset: source.asset,
        name: source.name,
        first: index,
        last: index,
      });
    return list;
  }, []);
  const qWords = current.question[lang].split(" ").length;
  const noteWords = current.note[lang].split(" ").length;
  const settled: Phase = {
    q: qWords,
    read: current.sources.length,
    answered: true,
    note: noteWords,
    sources: true,
    follow: true,
  };
  const patch = (next: Partial<Phase>) =>
    setPhase((prev) => {
      const merged = { ...prev, ...next };
      return merged.q === prev.q &&
        merged.read === prev.read &&
        merged.answered === prev.answered &&
        merged.note === prev.note &&
        merged.sources === prev.sources &&
        merged.follow === prev.follow
        ? prev
        : merged;
    });

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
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
  }, []);

  useEffect(() => {
    const sync = () => {
      if (document.hidden) timeline.current?.pause();
      else timeline.current?.resume();
    };
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    if (!started) return;
    if (language.current !== lang) {
      language.current = lang;
      setPhase(settled);
      return;
    }
    if (reduced) {
      setPhase(settled);
      return;
    }
    let active = true;
    let cleanup = () => {};
    import("gsap")
      .then(({ gsap }) => {
        if (!active || !stage.current) return;
        const ctx = gsap.context(() => {
          const state = { q: 0, note: 0 };
          const step = 0.42;
          const tl = gsap.timeline();
          tl.addLabel("ask", 0)
            .to(
              state,
              {
                q: qWords,
                duration: qWords * 0.06,
                ease: "none",
                onUpdate: () => active && patch({ q: Math.ceil(state.q) }),
              },
              0,
            )
            .addLabel("read", 0.35);
          current.sources.forEach((_, i) => {
            const at = 0.35 + i * step;
            tl.call(() => active && patch({ read: i }), [], at);
            tl.fromTo(
              '[data-packet="in"]',
              { left: "0%", opacity: 1 },
              {
                left: "100%",
                duration: step,
                ease: "none",
                immediateRender: false,
              },
              at,
            );
            tl.set('[data-packet="in"]', { opacity: 0 }, at + step);
          });
          const brainAt = 0.35 + current.sources.length * step;
          tl.call(
            () => active && patch({ read: current.sources.length }),
            [],
            brainAt,
          );
          tl.to(
            "[data-art]",
            {
              scale: 1.05,
              duration: 0.24,
              ease: "power2.inOut",
              yoyo: true,
              repeat: 1,
            },
            brainAt,
          );
          tl.fromTo(
            '[data-packet="out"]',
            { left: "0%", opacity: 1 },
            {
              left: "100%",
              duration: 0.36,
              ease: "none",
              immediateRender: false,
            },
            brainAt + 0.3,
          );
          const answerAt = brainAt + 0.7;
          tl.addLabel("answer", answerAt)
            .call(() => active && patch({ answered: true }), [], answerAt)
            .fromTo(
              '[data-fill="cover"]',
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.1,
                transformOrigin: "left center",
                immediateRender: false,
              },
              answerAt + 0.05,
            )
            .to(
              state,
              {
                note: noteWords,
                duration: noteWords * 0.035,
                ease: "none",
                onUpdate: () =>
                  active && patch({ note: Math.ceil(state.note) }),
              },
              answerAt + 0.2,
            );
          const sourcesAt = answerAt + 0.3 + noteWords * 0.035;
          const followAt = answerAt + 0.28 + noteWords * 0.035;
          tl.addLabel("sources", sourcesAt)
            .call(() => active && patch({ sources: true }), [], sourcesAt)
            .fromTo(
              "[data-row] > *",
              { opacity: 0, y: 6 },
              {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out",
                stagger: 0.07,
                immediateRender: false,
              },
              sourcesAt,
            )
            .fromTo(
              '[data-fill="row"]',
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.6,
                ease: "power3.out",
                stagger: 0.07,
                transformOrigin: "left center",
                immediateRender: false,
              },
              sourcesAt + 0.05,
            )
            .addLabel("follow", followAt)
            .call(() => active && patch({ follow: true }), [], followAt)
            .fromTo(
              "[data-chip]",
              { opacity: 0, y: 6 },
              {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out",
                immediateRender: false,
              },
              followAt,
            );
          timeline.current = tl;
        }, stage.current);
        cleanup = () => {
          timeline.current = null;
          ctx.revert();
        };
      })
      .catch(() => setPhase(settled));
    return () => {
      active = false;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, selection, turn, run, reduced, lang]);

  useEffect(() => {
    if (turn > 0) currentQuestion.current?.focus();
  }, [turn]);

  const go = (next: { selection?: number; turn?: number }) => {
    const apply = () => {
      setOpen(null);
      setShowSources(false);
      setPhase({
        q: 0,
        read: -1,
        answered: false,
        note: 0,
        sources: false,
        follow: false,
      });
      if (next.selection !== undefined) setSelection(next.selection);
      if (next.turn !== undefined) setTurn(next.turn);
      setStarted(true);
      setRun((value) => value + 1);
    };
    window.clearTimeout(exit.current);
    const node = content.current;
    if (reduced || !node) return apply();
    node.dataset.exit = "true";
    exit.current = window.setTimeout(() => {
      delete node.dataset.exit;
      apply();
    }, 160);
  };

  return (
    <section id="ask" className={"wrap section " + s.section}>
      <div className={s.intro}>
        <span className="mono">Nalar Chat</span>
        <h2>
          {t("Ask your company", "Tanya apa saja")}{" "}
          <em>{t("anything.", "soal perusahaan Anda.")}</em>
        </h2>
        <p>
          {t(
            "Ask in plain language. Every answer shows the records behind the number, and a follow-up keeps the context.",
            "Tanya dengan bahasa sehari-hari. Setiap jawaban menunjukkan catatan di balik angkanya, dan pertanyaan lanjutan tetap memakai konteks sebelumnya.",
          )}
        </p>
        <div
          className={s.choices}
          role="group"
          aria-label={t("Example questions", "Contoh pertanyaan")}
        >
          {scenarios.map((item, index) => (
            <button
              key={item.team[0]}
              type="button"
              aria-pressed={selection === index}
              onClick={() => {
                if (selection !== index || turn !== 0)
                  go({ selection: index, turn: 0 });
                if (window.matchMedia("(max-width: 820px)").matches) {
                  stage.current?.scrollIntoView({ block: "start" });
                }
              }}
            >
              <span>
                <small>{item.team[lang]}</small>
                {item.turns[0].question[lang]}
              </span>
              <Icon name="arrow" size={17} />
            </button>
          ))}
        </div>
      </div>
      <div className={s.stage}>
        <div className="ss-stage" ref={stage}>
          <WorkspaceFrame
            label="Nalar Chat · Web"
            detail={t("Pilot data example", "Contoh data pilot")}
          >
            <div className={s.workspace} ref={content}>
              <div className={s.thread}>
                {scenario.turns.slice(0, turn + 1).map((item, index) => (
                  <Fragment key={index}>
                    <p
                      className={s.question}
                      ref={index === turn ? currentQuestion : undefined}
                      tabIndex={index === turn ? -1 : undefined}
                    >
                      <Stream
                        text={item.question[lang]}
                        count={index < turn ? 99 : phase.q}
                      />
                    </p>
                    {index < turn && (
                      <div className={s.recap}>
                        <Icon name="check" size={14} />
                        <span>{item.label[lang]}</span>
                        <strong>
                          {item.prefix}
                          {item.figure[lang]}
                          {item.unit[lang] === "%"
                            ? "%"
                            : " " + item.unit[lang]}
                        </strong>
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
              <div
                className={s.flow}
                data-reading={phase.read >= 0 && !phase.answered}
                data-answered={phase.answered}
                aria-hidden
              >
                <div className={s.feed}>
                  {groups.map((group) => (
                    <span
                      key={group.asset + group.first}
                      title={
                        group.last > group.first
                          ? `${group.name} · ${group.last - group.first + 1} ${t("records", "catatan")}`
                          : group.name
                      }
                      data-read={phase.read >= group.first}
                      data-active={
                        phase.read >= group.first && phase.read <= group.last
                      }
                    >
                      <img
                        src={publicAsset(`/brand/${group.asset}.svg`)}
                        alt=""
                        width={29}
                        height={21}
                      />
                      {group.last > group.first && (
                        <b>{group.last - group.first + 1}</b>
                      )}
                    </span>
                  ))}
                </div>
                <i className={s.wire}>
                  <i data-packet="in" />
                </i>
                <div className={s.brain} data-art>
                  <ParticleArt
                    index={0}
                    dark={dark}
                    reduced={reduced}
                    mask={`url(${plate(0)})`}
                  />
                  <span>Brain</span>
                </div>
                <i className={s.wire}>
                  <i data-packet="out" />
                </i>
                <span className={s.output} data-done={phase.answered}>
                  <Icon name={phase.answered ? "check" : "file"} size={22} />
                </span>
              </div>
              <div
                key={`${selection}-${turn}-${lang}`}
                className={s.answer}
                data-answered={phase.answered}
                data-sources={phase.sources}
                data-follow={phase.follow}
              >
                <div className={s.summary} aria-hidden={!phase.answered}>
                  <div className={s.metric}>
                    <span>{current.label[lang]}</span>
                    <strong>
                      <span className={s.sr}>
                        {current.prefix}
                        {current.figure[lang]} {current.unit[lang]}
                      </span>
                      <span aria-hidden>
                        {current.prefix}
                        <Roll>
                          {phase.answered ? current.figure[lang] : current.zero}
                        </Roll>
                        {current.unit[lang] === "%" && "%"}
                      </span>
                      {current.unit[lang] !== "%" && (
                        <small aria-hidden>{current.unit[lang]}</small>
                      )}
                    </strong>
                  </div>
                  {current.cover && (
                    <div className={s.cover}>
                      <div className={s.coverTrack}>
                        <i
                          className={s.coverStock}
                          data-fill="cover"
                          style={{
                            width: `${(current.cover.days / current.cover.scale) * 100}%`,
                          }}
                        />
                        <i
                          className={s.coverGap}
                          data-fill="cover"
                          style={{
                            left: `${(current.cover.days / current.cover.scale) * 100}%`,
                            width: `${((current.cover.delivery - current.cover.days) / current.cover.scale) * 100}%`,
                          }}
                        />
                        <i
                          className={s.coverDelivery}
                          style={{
                            left: `${(current.cover.delivery / current.cover.scale) * 100}%`,
                          }}
                        />
                      </div>
                      <div className={s.coverLegend}>
                        <span>
                          <i className={s.coverStock} />
                          {t("3 days on hand", "Stok 3 hari")}
                        </span>
                        <span>
                          <i className={s.coverGap} />
                          {t("2 days short", "Kurang 2 hari")}
                        </span>
                        <span>
                          <i className={s.coverDelivery} />
                          {t("Delivery in 5 days", "Kiriman 5 hari lagi")}
                        </span>
                      </div>
                    </div>
                  )}
                  <p>
                    <Stream
                      text={current.note[lang]}
                      count={phase.answered ? phase.note : 0}
                    />
                  </p>
                </div>
                {!phase.answered && (
                  <span className={s.checking} role="status">
                    {t("Checking connected sources…", "Memeriksa sumber data…")}
                  </span>
                )}
                {turn < scenario.turns.length - 1 && (
                  <div className={s.follow} data-chip>
                    <span>{t("Ask a follow-up", "Tanya lanjutan")}</span>
                    <button
                      type="button"
                      disabled={!phase.follow}
                      onClick={() => go({ turn: turn + 1 })}
                    >
                      {scenario.turns[turn + 1].question[lang]}
                      <Icon name="arrow" size={16} />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className={s.sourcesToggle}
                  disabled={!phase.sources}
                  aria-expanded={showSources}
                  aria-controls="ask-sources"
                  onClick={() => setShowSources(!showSources)}
                >
                  {showSources
                    ? t("Hide sources", "Sembunyikan sumber")
                    : t(
                        `View ${current.sources.length} sources`,
                        `Lihat ${current.sources.length} sumber`,
                      )}
                  <Icon name="down" size={16} />
                </button>
                <div
                  id="ask-sources"
                  className={s.provenance}
                  data-expanded={showSources}
                  aria-hidden={!phase.sources}
                >
                  <div className={s.provHead}>
                    <span>{t("Calculated from", "Dihitung dari")}</span>
                    <small>
                      {current.sources.length} {t("records", "catatan")}
                    </small>
                  </div>
                  <ul>
                    {current.sources.map((source, index) => (
                      <li key={index} data-row data-open={open === index}>
                        <button
                          type="button"
                          aria-expanded={open === index}
                          aria-controls={`ask-record-${index}`}
                          disabled={!phase.sources}
                          onClick={() => setOpen(open === index ? null : index)}
                        >
                          <img
                            src={publicAsset(`/brand/${source.asset}.svg`)}
                            alt=""
                            width={22}
                            height={16}
                          />
                          <span className={s.rowLabel}>
                            <small>{source.name}</small>
                            {source.label[lang]}
                          </span>
                          <span className={s.rowValue}>
                            {source.value[lang]}
                          </span>
                        </button>
                        {source.share !== undefined && (
                          <span className={s.track} aria-hidden>
                            <i
                              data-fill="row"
                              style={{ width: `${source.share * 100}%` }}
                            />
                          </span>
                        )}
                        <span
                          id={`ask-record-${index}`}
                          className={s.record}
                          hidden={open !== index}
                        >
                          <Icon name="file" size={14} />
                          {source.record[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className={s.total}>
                    <span>
                      {financeFollowUp
                        ? t(
                            "Total gross profit · all channels",
                            "Total laba kotor · semua kanal",
                          )
                        : t("Result", "Hasil")}
                    </span>
                    <strong>{current.total[lang]}</strong>
                  </p>
                </div>
              </div>
            </div>
          </WorkspaceFrame>
        </div>
        <div className={s.handoff}>
          <a
            className="textlink"
            href="#pilot"
            onClick={() => onPilot(pilotTeams[selection])}
          >
            {t(
              `See the ${scenario.team[lang]} pilot`,
              `Lihat pilot ${scenario.team[lang]}`,
            )}
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
