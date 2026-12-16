import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import ParticleArt from "./ParticleArt";
import { plate } from "../lib/portraits";
import { Roll } from "./stage/Roll";
import { Stream } from "./stage/Stream";
import s from "./AskAnything.module.css";

type Translate = (a: string, b: string) => string;

// One clear, new scenario: a CEO asks for the month's real gross profit and
// gets a single answer that traces to its sources and stops at a human approval.
const contrasts: [string, string, string, string][] = [
  [
    "Six apps, three answers",
    "Enam aplikasi, tiga angka",
    "One answer, with its sources",
    "Satu jawaban, dengan sumbernya",
  ],
  [
    "Found in next month's report",
    "Ketahuan di laporan bulan depan",
    "Flagged the same day",
    "Terdeteksi hari ini juga",
  ],
  [
    "Hours of copying and chasing",
    "Berjam-jam menyalin dan mengejar",
    "Drafted, waiting for your OK",
    "Siap draft, tinggal Anda setujui",
  ],
];

const trust: ["lock" | "shield" | "people", string, string, string, string][] = [
  [
    "lock",
    "Sovereign",
    "In Indonesia, on your servers",
    "Berdaulat",
    "Di Indonesia, di server Anda",
  ],
  [
    "shield",
    "Private",
    "Never trains on your data",
    "Privat",
    "Tak melatih model dengan data Anda",
  ],
  [
    "people",
    "Governed",
    "Follows your roles and approvals",
    "Terkontrol",
    "Mengikuti peran dan persetujuan",
  ],
];

export default function AskAnything({
  id,
  dark,
  reduced,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const t: Translate = (a, b) => (id ? b : a);
  const stage = useRef<HTMLDivElement>(null);
  const [seen, begin] = useState(false);
  const [phase, setPhase] = useState(0);
  const [qShown, setQ] = useState(0);
  const [aShown, setA] = useState(0);

  const question = t(
    "What was our gross profit in July?",
    "Berapa laba kotor kita Juli ini?",
  );
  const figure = t("Rp 1.84 bn", "Rp1,84 M");
  const note = t(
    "a 22.3% margin, already net of returns and discounts — not just one app's number.",
    "margin 22,3%, sudah net retur dan potongan — bukan cuma angka satu aplikasi.",
  );
  const Q = question.split(" ").length;
  const N = note.split(" ").length;

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          begin(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);

  // Choreography: type the question, think, stream the answer, land the sources,
  // then hold on the approval. Reduced motion settles straight to the end.
  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setPhase(5);
      setQ(Q);
      setA(N);
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, ms));
    setPhase(0);
    setQ(0);
    setA(0);
    for (let w = 0; w <= Q; w++) at(w * 52, () => setQ(w));
    const qEnd = Q * 52;
    at(qEnd + 220, () => setPhase(1));
    const aStart = qEnd + 220 + 1050;
    at(aStart, () => setPhase(2));
    for (let w = 0; w <= N; w++) at(aStart + 240 + w * 38, () => setA(w));
    const aEnd = aStart + 240 + N * 38;
    at(aEnd + 260, () => setPhase(3));
    at(aEnd + 260 + 360, () => setPhase(4));
    return () => timers.forEach((x) => clearTimeout(x));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduced]);

  return (
    <section id="ask" className={"wrap section " + s.section}>
      <div className={s.layout}>
        <div className={s.introTop}>
          <p className={s.eyebrow}>
            <span className="mono">Nalar Chat</span>
          </p>
          <h2>
            {t("Ask your company", "Tanya apa saja")}{" "}
            <em>{t("anything.", "soal perusahaan Anda.")}</em>
          </h2>
          <p className={s.lede}>
            {t(
              "One question, one answer that traces back to the source — and knows what must wait for a person.",
              "Satu pertanyaan, satu jawaban yang bisa ditelusuri ke sumbernya — dan tahu apa yang harus menunggu persetujuan.",
            )}
          </p>
        </div>

        <div
          ref={stage}
          className={"ss-stage " + s.stage}
          data-ready={seen}
          data-phase={phase}
        >
          <div className={s.meta}>
            <span className="mono">Nalar Chat</span>
            <span>{t("Sample data", "Data contoh")}</span>
          </div>

          <div className={s.art} aria-hidden>
            <ParticleArt index={0} dark={dark} reduced={reduced} mask={"url(" + plate(0) + ")"} />
          </div>

          <div className={s.chat}>
            <div className={s.thread}>
              {phase >= 1 || (seen && !reduced && qShown > 0) ? (
                <div className={s.qrow}>
                  <span className={s.role}>{t("CEO", "CEO")}</span>
                  <div className={s.qbub}>
                    <Stream text={question} count={qShown} />
                  </div>
                </div>
              ) : null}

              {phase === 1 ? (
                <div className={s.thinking}>
                  <Icon name="data" size={15} />
                  {t("Checking 3 systems", "Memeriksa 3 sistem")}
                  <span className={s.dots} aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              ) : null}

              {phase >= 2 ? (
                <div className={s.abub} aria-live="polite">
                  <span className={s.alabel}>
                    {t("Gross profit · July", "Laba kotor · Juli")}
                  </span>
                  <span className={s.afigure}>
                    <Roll>{figure}</Roll>
                  </span>
                  <p className={s.anote}>
                    <Stream text={note} count={aShown} />
                  </p>
                  {phase >= 3 ? (
                    <div className={s.sources}>
                      {["SAP", "Accurate", "Odoo"].map((name) => (
                        <span key={name}>{name}</span>
                      ))}
                    </div>
                  ) : null}
                  {phase >= 4 ? (
                    <div className={s.decision}>
                      <Icon name="shield" size={16} />
                      <span>
                        {t(
                          "Monthly P&L drafted — waiting for your approval",
                          "Laba rugi bulanan siap — menunggu persetujuan Anda",
                        )}
                      </span>
                      <b className={s.ok}>{t("Approve", "Setujui")}</b>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className={s.composer} aria-hidden>
              <i className={s.caret} />
              <span>{t("Ask anything…", "Tanya apa saja…")}</span>
            </div>

            <div className={s.controls}>
              <span className={s.disclaim}>
                {t("Figures are illustrative", "Angka bersifat ilustratif")}
              </span>
            </div>
          </div>
        </div>

        <div className={s.introBottom}>
          <ul className={s.contrast}>
            {contrasts.map(([be, bi, ae, ai], i) => (
              <li key={i} className={s.crow}>
                <span className={s.before}>{t(be, bi)}</span>
                <Icon name="arrow" size={15} />
                <span className={s.after}>{t(ae, ai)}</span>
              </li>
            ))}
          </ul>
          <div className={s.trust}>
            {trust.map(([icon, et, ed, it, ind], i) => (
              <div key={i} className={s.titem}>
                <Icon name={icon} size={17} />
                <span className={s.ttext}>
                  <b>{t(et, it)}</b>
                  <small>{t(ed, ind)}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
