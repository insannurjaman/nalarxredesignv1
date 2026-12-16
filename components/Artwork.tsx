import { publicAsset } from "../lib/public-asset";
import { useEffect, useRef, useState } from "react";
import { plate, products } from "../lib/portraits";
import { Icon } from "./Icon";
import { Stream } from "./stage/Stream";
import s from "./Artwork.module.css";

const duration = 12.8; // 12 seconds of story, then dissolve into a fresh question.
const keyframes = [3.25, 6.76, 10];
const cues = [
  ...Array.from({ length: 26 }, (_, index) => index / 24),
  ...Array.from({ length: 7 }, (_, index) => 2.48 + index / 10),
  ...Array.from({ length: 7 }, (_, index) => 5.74 + index / 6),
  1.11,
  1.24,
  1.72,
  2.31,
  3.1,
  4.15,
  4.42,
  5.29,
  5.45,
  6.54,
  7.38,
  7.54,
  7.82,
  8.36,
  8.83,
  9.35,
  12,
  12.43,
].sort((a, b) => a - b);

function useWalkthrough(reduced: boolean, dark: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const figure = useRef<HTMLElement>(null);
  const clock = useRef(0);
  const theme = useRef(dark);
  const [time, setTime] = useState(0);
  useEffect(() => {
    theme.current = dark;
  }, [dark]);
  useEffect(() => {
    const node = figure.current!,
      surface = canvas.current!;
    if (reduced) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches)
        setTime(keyframes[2]);
      return;
    }
    let visible = false,
      frame = 0,
      last = 0,
      removed = false,
      lastCue = -1;
    let particles: ReturnType<
      typeof import("../lib/hero-particles").heroParticles
    >;
    import("../lib/hero-particles")
      .then(({ heroParticles }) => {
        if (!removed) particles = heroParticles(surface);
      })
      .catch(() => {
        /* CSS portraits remain available without the renderer. */
      });

    function render(now: number) {
      frame = requestAnimationFrame(render);
      if (last && now - last < 30) return;
      const t = (clock.current =
        (clock.current + (last ? (now - last) / 1000 : 0)) % duration);
      last = now;
      particles?.draw(t, theme.current);
      // The UI only re-renders at a cue, typed letter, streamed word or chart tick.
      const cue = cues.findIndex((n) => n > t);
      if (cue !== lastCue) {
        setTime(t);
        lastCue = cue;
      }
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(render);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      removed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
      particles?.dispose();
    };
  }, [reduced]);
  function seek(i: number) {
    clock.current = keyframes[i];
    setTime(clock.current);
  }
  return { canvas, figure, time, seek };
}

function Trails({ step, active }: { step: number; active: boolean }) {
  const end = [32, 53, 76][step];
  const paths = [
    "M10 42 C21 42 23 59 36 57",
    step === 0 ? "M90 58 C79 58 77 41 64 43" : "M64 43 C77 41 79 58 90 58",
    `M${50 + (end - 50) * 0.33} 72 C${50 + (end - 50) * 0.33} 92 ${end} 87 ${end} 101`,
  ];
  return (
    <svg
      className={s.trails}
      data-on={active}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      {paths.map((d, i) => (
        <g key={i} fill="none" stroke="currentColor" strokeLinecap="round">
          <path d={d} strokeWidth=".2" opacity=".36" />
          <path
            d={d}
            pathLength="100"
            strokeWidth=".48"
            strokeDasharray="1 9 2 18 1 6 2 11"
            className={s.dust}
          />
          <path
            d={d}
            pathLength="100"
            strokeWidth=".98"
            strokeDasharray="4 100"
            className={s.pulse}
          />
        </g>
      ))}
    </svg>
  );
}

type Props = {
  id: boolean;
  dark: boolean;
  reduced: boolean;
  onChoose: (step: number) => void;
};

export default function Artwork({ id, dark, reduced, onChoose }: Props) {
  const {
    canvas,
    figure,
    time: playhead,
    seek,
  } = useWalkthrough(reduced, dark);
  // Restore the composer while the previous answer is fully faded.
  const time = playhead >= 12.43 ? 0 : playhead;
  const t = (en: string, bahasa: string) => (id ? bahasa : en);
  const step = time < 4.42 ? 0 : time < 8.36 ? 1 : 2;
  const question = t(
    "How long will stock last in Bekasi?",
    "Stok Bekasi cukup sampai kapan?",
  );
  const answer = t(
    "Bekasi has 4 days of stock left.",
    "Stok Bekasi cukup untuk 4 hari.",
  );
  const sample = t("Sample data", "Data contoh");
  const sent = time >= 1.24,
    chart = time >= 5.45,
    review = time >= 7.82;
  const days = 4 + Math.min(6, Math.max(0, Math.floor((time - 5.74) * 6)));
  const stage = chart
    ? "transfer"
    : time >= 4.15
      ? "analysis"
      : sent
        ? "stock"
        : "ask";
  return (
    <figure
      ref={figure}
      className={s.figure}
      aria-label={t("Example warehouse workflow", "Contoh alur kerja gudang")}
    >
      <div
        className={"ss-stage " + s.stage}
        id="hero-example"
        data-mark={products[step] + " example"}
        data-product={step}
        data-stage={stage}
        data-reset={playhead >= 12}
      >
        <div
          className={s.art}
          role="img"
          aria-label={t(
            [
              "Brain reads Odoo and SAP",
              "Workers propose a transfer from Surabaya to Bekasi",
              "Vault protects the draft",
            ][step],
            [
              "Brain membaca Odoo dan SAP",
              "Workers mengusulkan transfer dari Surabaya ke Bekasi",
              "Vault melindungi draf",
            ][step],
          )}
        >
          {products.map((name, i) => (
            <Trails key={name} step={i} active={step === i} />
          ))}
          <div className={s.portrait}>
            <canvas ref={canvas} aria-hidden width={980} height={868} />
            <div
              className={s.poster}
              style={{ maskImage: "url(" + plate(step) + ")" }}
            />
          </div>
          {products.map((name, i) => (
            <div
              key={name}
              className={s.pair}
              data-role={name}
              data-on={step === i}
              aria-hidden
            >
              {i === 0 ? (
                ["odoo", "sap"].map((brand) => (
                  <span key={brand}>
                    <img
                      alt=""
                      width="52"
                      height="28"
                      src={publicAsset(`/brand/${brand}.svg`)}
                    />
                  </span>
                ))
              ) : i === 1 ? (
                ["Surabaya", "Bekasi"].map((place, j) => (
                  <span key={place}>
                    <strong>{place}</strong>
                    <small>
                      {j ? "+" : "−"}120 {t("units", "unit")}
                    </small>
                  </span>
                ))
              ) : (
                <>
                  <span>
                    <Icon name="file" />
                  </span>
                  <span>
                    <Icon name="lock" />
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
        <div className={s.card}>
          <div className={s.head}>
            <strong>
              <i className={s.mark} />
              Nalar
            </strong>
            {products.map((name, i) => (
              <button
                key={name}
                aria-pressed={step === i}
                aria-controls="hero-example"
                aria-describedby={"hero-" + name}
                onClick={() => {
                  seek(i);
                  onChoose(i);
                }}
              >
                <span>
                  <i data-done={i < step}>
                    <Icon name="check" size={14} />
                  </i>
                  {name}
                </span>
              </button>
            ))}
          </div>
          <div className={s.chat} aria-hidden>
            <div className={s.ask} data-on={!sent}>
              <span>{t("Ask Nalar", "Tanya Nalar")}</span>
              {sample}
            </div>
            <div className={s.bubble} data-sent={sent}>
              <span>
                {question.slice(0, 10 + Math.floor(time * 24))}
                {time < 1.11 && <b className={s.caret} />}
              </span>
              <i data-press={time >= 1.11}>
                <Icon name="up" />
              </i>
            </div>
            <div className={s.answer} data-on={time >= 1.72}>
              <i className={s.mark} />
              <span className={s.thinking} data-on={time < 2.31}>
                {t("Checking inventory", "Membaca data stok")}
                <i className={s.dots} />
              </span>
              <Stream
                text={answer}
                count={Math.max(0, 1 + Math.floor((time - 2.48) * 10))}
              />
              <small data-on={time >= 3.1}>
                {t(
                  "80 units in stock · 20 units used daily",
                  "80 unit tersedia · Pemakaian 20 unit/hari",
                )}
              </small>
            </div>
            <span
              className={s.calculating}
              data-on={time >= 4.42 && time < 5.29}
            >
              {t("Calculating transfer quantity", "Menghitung usulan transfer")}
              <i className={s.dots} />
            </span>
            <div className={s.chart} data-on={chart} data-review={review}>
              <div className={s.route}>
                <span>Surabaya</span> <Icon name="arrow" /> <span>Bekasi</span>
                <strong>120 {t("units", "unit")}</strong>
              </div>
              <div className={s.bar}>
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} data-full={days > i} />
                ))}
              </div>
              <div className={s.forecast}>
                {t("Projected stock", "Proyeksi stok")}{" "}
                <strong>
                  {days} {t("days", "hari")}
                </strong>
              </div>
              <div
                className={s.draft}
                data-on={!review}
                data-press={time >= 7.38 && time < 7.54}
              >
                {t("Create draft", "Buat draf")}
                <svg
                  className={s.pointer}
                  data-on={time >= 6.54 && !review}
                  viewBox="0 0 27 31"
                >
                  <path
                    d="M2 2 4 24 10 18 15 28 20 25 15 16 24 16 Z"
                    fill="#14161b"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
                <i className={s.tap} data-on={time >= 7.38 && !review} />
              </div>
              <span className={s.waiting} data-on={review && time < 8.83}>
                <i className={s.dots} />
              </span>
              <div className={s.approval} data-on={time >= 8.83}>
                <Icon name="lock" />
                {t(
                  "Awaiting warehouse manager approval",
                  "Menunggu persetujuan kepala gudang",
                )}
              </div>
            </div>
          </div>
          <div
            className={s.footer}
            aria-hidden
            data-on={time >= 1.72 && time < 12}
          >
            {sample}
            <span data-on={time < 9.35}>Odoo · SAP</span>
            <strong data-on={time >= 9.35}>
              <Icon name="check" size={14} />
              {t("Draft recorded in audit log", "Draf tercatat di log audit")}
            </strong>
          </div>
        </div>
      </div>
      <figcaption className={s.transcript}>
        {sample}.{" "}
        <span id="hero-Brain">
          {t(
            "Brain finds 80 units in Bekasi, enough for four days at 20 units a day.",
            "Brain menghitung stok Bekasi sebanyak 80 unit, cukup untuk empat hari dengan pemakaian 20 unit per hari.",
          )}
        </span>{" "}
        <span id="hero-Workers">
          {t(
            "Workers draft a transfer of 120 units from Surabaya to cover ten days.",
            "Workers menyiapkan draf transfer 120 unit dari Surabaya agar stok cukup untuk sepuluh hari.",
          )}
        </span>{" "}
        <span id="hero-Vault">
          {t(
            "Vault logs the draft for approval by the warehouse manager.",
            "Vault mencatat draf yang menunggu persetujuan kepala gudang.",
          )}
        </span>
      </figcaption>
    </figure>
  );
}
