import { publicAsset } from "../lib/public-asset";
import { useEffect, useRef, useState } from "react";
import { Roll } from "./stage/Roll";
import { WorkspaceBar } from "./ProductPreview";
import { Icon } from "./Icon";
import s from "./Platform.module.css";

import { products as names, plate } from "../lib/portraits";
const dwell = 4800;

type Props = {
  id: boolean;
  reduced: boolean;
  cue: { step: number; play: boolean } | null;
};

// A single stock record stays in view. Only the forecast and the review
// request change. No approval is implied by reaching the end of playback.
export default function Platform({ id, reduced, cue }: Props) {
  const t = (en: string, bahasa: string) => (id ? bahasa : en);
  const frame = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const started = useRef(false);
  const remaining = useRef(dwell);
  const [run, restart] = useState(0);
  function select(i: number, play = false) {
    started.current = true;
    restart((n) => n + 1);
    setStep(i);
    setPlaying(play && i < 2);
  }

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let showing = false;
    const update = () => setVisible(showing && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        showing = entry.intersectionRatio >= 0.55;
        update();
      },
      { threshold: 0.55 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    function deepLink() {
      const i = names.findIndex(
        (n) => location.hash === "#pl-" + n.toLowerCase(),
      );
      if (i >= 0) select(i);
    }
    deepLink();
    window.addEventListener("hashchange", deepLink);
    return () => window.removeEventListener("hashchange", deepLink);
  }, []);
  useEffect(() => {
    if (cue) select(cue.step, cue.play && !reduced);
  }, [cue]);
  useEffect(() => {
    if (reduced) setPlaying(false);
    else if (visible && !started.current) select(0, true);
  }, [visible, reduced]);
  useEffect(() => {
    remaining.current = dwell;
  }, [run]);
  useEffect(() => {
    if (!playing || !visible) return;
    const start = performance.now();
    const time = remaining.current;
    const timer = window.setTimeout(() => select(step + 1, true), time);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, time - (performance.now() - start));
    };
  }, [step, playing, visible, run]);

  const roles = [
    t(
      "Reads the stock record and applies one metric across warehouses.",
      "Membaca catatan stok dan memakai rumus yang sama untuk tiap gudang.",
    ),
    t(
      "Flag low stock and draft a transfer.",
      "Mendeteksi stok menipis dan menyusun draf transfer.",
    ),
    t(
      "Shows who can see the draft and who can approve it.",
      "Menunjukkan siapa yang boleh melihat dan menyetujui draf.",
    ),
  ];
  const status = [
    [
      t("Stock coverage", "Cakupan stok"),
      t(
        "At 20 units a day, Bekasi has four days left.",
        "Dengan pemakaian 20 unit per hari, stok Bekasi cukup untuk 4 hari.",
      ),
    ],
    [
      t("Transfer draft", "Draf transfer"),
      t(
        "Move 120 units from Surabaya to Bekasi.",
        "120 unit dari Surabaya ke Bekasi.",
      ),
    ],
    [
      t("Awaiting approval", "Menunggu persetujuan"),
      t(
        "Draft logged. Only the warehouse manager can approve.",
        "Draf tercatat. Hanya kepala gudang yang bisa menyetujui.",
      ),
    ],
  ];
  const days = t("days", "hari");
  const approval = step === 2;
  const record = [
    [t("Can view", "Bisa melihat"), t("Operations team", "Tim operasional")],
    [t("Hidden from", "Tanpa akses"), t("Sales team", "Tim penjualan")],
    [t("Approver", "Penyetuju"), t("Warehouse manager", "Kepala gudang")],
  ];
  const forecast = step > 0;
  const title = approval
    ? t("Transfer access", "Akses transfer")
    : forecast
      ? t("Projected stock", "Proyeksi stok")
      : t("Current stock", "Stok saat ini");
  const coverage = forecast ? [10, 12] : [4, 18];
  return (
    <section className={s.platform} id="platform">
      <div className={"wrap " + s.layout} id="how-it-works">
        <div className={s.copy}>
          <div className={s.eyebrow}>
            <img
              src={publicAsset("/brand/mark.svg")}
              width="16"
              height="16"
              alt=""
            />
            {t("Behind the Bekasi example", "Di balik contoh stok Bekasi")}
          </div>
          <h2>
            {t("Where the answer", "Dari mana")}{" "}
            <em>{t("comes from.", "jawabannya?")}</em>
          </h2>
          <div
            className={s.list}
            role="group"
            aria-label={t("Explore the platform", "Jelajahi platform")}
          >
            {names.map((name, i) => (
              <button
                key={name}
                id={"pl-" + name.toLowerCase()}
                aria-pressed={step === i}
                aria-controls="stock-story"
                onClick={() => select(i)}
              >
                <i
                  aria-hidden
                  style={{ maskImage: "url(" + plate(i, true) + ")" }}
                />
                <span>
                  {name}
                  <small>{roles[i]}</small>
                </span>
                <Icon name="arrow" size={19} />
              </button>
            ))}
          </div>
          <p className={s.mobileRole} key={step}>
            {roles[step]}
          </p>
        </div>
        <div ref={frame} id="stock-story" className={s.frame}>
          <div
            className={"ss-stage " + s.stage}
            data-mark={names[step]}
            aria-hidden="true"
          >
            <div className={s.sheet}>
              <WorkspaceBar
                icon={approval ? "lock" : forecast ? "file" : "data"}
                label={
                  approval
                    ? t("Vault · Access review", "Vault · Tinjauan akses")
                    : forecast
                      ? t(
                          "Workspace · Transfer draft",
                          "Workspace · Draf transfer",
                        )
                      : t("Odoo · Inventory", "Odoo · Persediaan")
                }
                detail="SKU-A14"
              />
              <div className={s.title}>
                <Roll variant="fade">{title}</Roll>
              </div>
              <div className={s.layers}>
                <div className={s.record} data-visible={approval}>
                  {record.map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
                <div data-visible={!approval}>
                  {["Bekasi", "Surabaya"].map((city, i) => (
                    <div key={city} className={s.city}>
                      <div>
                        {city}
                        <strong>
                          <Roll delay={130} align="end">
                            {coverage[i] + " " + days}
                          </Roll>
                        </strong>
                      </div>
                      <div className={s.bars}>
                        {Array.from({ length: 20 }, (_, n) => (
                          <i
                            key={n}
                            style={{
                              transitionDelay:
                                Math.abs(n - (i ? 17 : 4)) * 44 + "ms",
                            }}
                            data-filled={n < coverage[i]}
                            data-shift={forecast && i === 0 && n >= 4 && n < 10}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {status.map(([label, detail], i) => (
              <div
                className={s.receipt}
                data-part={names[i]}
                data-visible={step === i}
                key={i}
              >
                <span className={s.icon}>
                  <Icon
                    name={i === 0 ? "branch" : i === 1 ? "file" : "lock"}
                    size={22}
                  />
                </span>
                <div>
                  <strong>{label}</strong>
                  <div>{detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={s.sr} aria-live="polite" aria-atomic="true">
            {names[step]}. {title}.{" "}
            {approval
              ? record.map((pair) => pair.join(" ")).join(". ")
              : "Bekasi " +
                coverage[0] +
                " " +
                days +
                ". Surabaya " +
                coverage[1] +
                " " +
                days}
            . {status[step].join(". ")}
          </div>
          <div className={s.controls}>
            <span>{t("Sample data", "Data contoh")}</span>

            {approval ? (
              <a href="#briefing">
                {t("Briefing", "Ringkasan")}
                <Icon name="arrow" size={16} />
              </a>
            ) : (
              <button onClick={() => select(step + 1)}>
                {names[step + 1]}
                <Icon name="arrow" size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
