import { useEffect, useRef, useState } from "react";
import { businessCases, type BusinessCase } from "../lib/business-cases";
import { publicAsset } from "../lib/public-asset";
import { Icon } from "./Icon";
import { ProductPhone, WorkspaceFrame } from "./ProductPreview";
import { Roll } from "./stage/Roll";
import { Stream } from "./stage/Stream";
import s from "./BusinessCases.module.css";

type Props = {
  id: boolean;
  reduced: boolean;
  dark: boolean;
  selected: number;
  onSelect: (index: number) => void;
};

function CaseDemo({
  example,
  id,
  animate,
  review,
  showReview,
}: {
  example: BusinessCase;
  id: boolean;
  animate: boolean;
  review: boolean;
  showReview: (open: boolean) => void;
}) {
  const lang = id ? 1 : 0;
  const [visibleWords, setVisibleWords] = useState(0);
  const draft = example.draft[lang];
  const words = draft.split(" ").length;
  const drafting = animate && visibleWords < words;

  useEffect(() => {
    if (!animate || review || visibleWords >= words) return;
    const delay = visibleWords === 0 ? 520 : 43;
    const timer = window.setTimeout(
      () => setVisibleWords(visibleWords + 1),
      delay,
    );
    return () => window.clearTimeout(timer);
  }, [animate, review, visibleWords, words]);

  return (
    <div className={s.windowBody} data-animate={animate}>
      <div className={s.finding}>
        <span className={s.recordIcon}>
          <Icon name="data" size={18} />
        </span>
        <div className={s.record}>
          <span>{example.source[lang]}</span>
          <strong>{example.record[lang]}</strong>
        </div>
        <span className={s.signal}>{example.signal[lang]}</span>
      </div>

      <div className={s.connector} aria-hidden>
        <span />
      </div>

      <div className={s.draft}>
        <div className={s.draftHead}>
          <span className={s.draftLabel}>
            <Icon name="file" size={16} />
            {id ? "Draf agen" : "Agent draft"}
          </span>
          <span className={s.status} data-drafting={drafting}>
            <span className={s.statusIcon}>
              <Icon name="lock" size={14} />
            </span>
            <Roll align="end" variant="fade">
              {drafting
                ? id
                  ? "Menyiapkan draf"
                  : "Preparing draft"
                : id
                  ? "Menunggu tinjauan"
                  : "Pending review"}
            </Roll>
          </span>
        </div>
        <p className={s.message}>
          <span className={s.srOnly}>{draft}</span>
          <span aria-hidden>
            <Stream text={draft} count={drafting ? visibleWords : words} />
          </span>
        </p>
        <div className={s.draftFoot}>
          <button
            type="button"
            className={s.reviewButton}
            aria-expanded={review}
            aria-controls="case-review"
            onClick={() => {
              setVisibleWords(words);
              showReview(!review);
            }}
          >
            <Roll variant="fade">
              {review
                ? id
                  ? "Tutup tinjauan"
                  : "Close review"
                : id
                  ? "Tinjau draf contoh"
                  : "Review sample draft"}
            </Roll>
            <Icon name="down" size={16} />
          </button>
        </div>
        <div
          id="case-review"
          className={s.review}
          aria-hidden={!review}
          data-open={review}
        >
          <div>
            <div className={s.reviewContent}>
              <Icon name="shield" size={18} />
              <div>
                <strong>{example.reviewer[lang]}</strong>
                <p>{example.decision[lang]}</p>
              </div>
              <span>{id ? "Draf belum dijalankan" : "Draft has not run"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BusinessCases({
  id,
  reduced,
  dark,
  selected,
  onSelect,
}: Props) {
  const lang = id ? 1 : 0;
  const example = businessCases[selected];
  const demo = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  const [view, setView] = useState<"web" | "phone">("web");
  const [review, showReview] = useState(false);
  const mobileMessages = [
    [
      "Which quote needs a follow-up?",
      "Penawaran mana yang perlu ditindaklanjuti?",
    ],
    [
      "Which invoice needs attention?",
      "Tagihan mana yang perlu ditindaklanjuti?",
    ],
    ["Which warehouse is running low?", "Gudang mana yang stoknya menipis?"],
  ] as const;

  function openFromPhone() {
    setView("web");
    showReview(true);
    requestAnimationFrame(() => {
      const trigger = demo.current?.querySelector<HTMLButtonElement>(
        '[aria-controls="case-review"]',
      );
      trigger?.focus({ preventScroll: true });
      trigger?.scrollIntoView({
        block: "nearest",
        behavior: reduced ? "instant" : "smooth",
      });
    });
  }

  useEffect(() => {
    const node = demo.current;
    if (reduced || started || !node) return;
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
  }, [reduced, started]);

  return (
    <section
      id="use-cases"
      className={s.section}
      aria-labelledby="use-cases-title"
    >
      <div className="wrap">
        <header className={s.heading}>
          <h2 id="use-cases-title">
            {id ? "Pilih pekerjaan" : "Pick a job"}{" "}
            <em>{id ? "pertama." : "to start with."}</em>
          </h2>
          <p>
            {id
              ? "Pilih divisi, lalu tinjau draf yang disiapkan agen."
              : "Pick a department, then review the agent's draft."}
          </p>
        </header>

        <div
          className={s.switcher}
          role="group"
          aria-label={id ? "Pilih divisi" : "Choose a department"}
        >
          {businessCases.map((item, index) => (
            <button
              key={item.id}
              type="button"
              data-case={item.id}
              aria-pressed={index === selected}
              aria-controls="business-example"
              onClick={() => {
                setStarted(true);
                if (index !== selected) showReview(false);
                onSelect(index);
              }}
            >
              <i
                style={{
                  maskImage: `url(${publicAsset(`/portraits/agent-${item.portrait}-small.webp`)})`,
                }}
                aria-hidden
              />
              {item.department[lang]}
            </button>
          ))}
        </div>

        <article
          id="business-example"
          className={s.example}
          data-case={example.id}
        >
          <div className={s.context}>
            <div key={example.id} className={s.contextBody}>
              <h3>{example.title[lang]}</h3>
              <dl>
                <div>
                  <dt>{id ? "Keputusan tim" : "Team decision"}</dt>
                  <dd>
                    {example.reviewer[lang]}. {example.decision[lang]}
                  </dd>
                </div>
                <div>
                  <dt>{id ? "Metrik pilot" : "Pilot metric"}</dt>
                  <dd>{example.measure[lang]}</dd>
                </div>
              </dl>
            </div>
            <a className={"textlink " + s.pilotLink} href="#pilot">
              {id ? "Lihat rencana pilot" : "See the pilot plan"}
              <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className={s.devices} data-view={view}>
            <div
              className={s.viewSwitch}
              role="group"
              aria-label={id ? "Pilih layar demo" : "Choose demo screen"}
            >
              <button
                type="button"
                aria-pressed={view === "web"}
                aria-controls="case-demo"
                onClick={() => setView("web")}
              >
                <Icon name="data" size={16} />
                Dashboard
              </button>
              <button
                type="button"
                aria-pressed={view === "phone"}
                aria-controls="case-phone"
                onClick={() => setView("phone")}
              >
                <Icon name="phone" size={16} />
                WhatsApp
              </button>
            </div>
            <div
              ref={demo}
              id="case-demo"
              className={"ss-stage " + s.window}
              data-mark={example.id}
            >
              <WorkspaceFrame
                label={
                  id
                    ? "Workspace · Antrean tinjauan"
                    : "Workspace · Review queue"
                }
                detail={id ? "Data contoh" : "Sample data"}
              >
                <CaseDemo
                  key={example.id + lang}
                  example={example}
                  id={id}
                  review={review}
                  showReview={showReview}
                  animate={started && !reduced}
                />
              </WorkspaceFrame>
            </div>
            <div id="case-phone" className={s.phoneView}>
              <ProductPhone
                title="Nalar"
                channel="WhatsApp"
                note={id ? "Data contoh" : "Sample data"}
                message={mobileMessages[selected][lang]}
                reply={
                  <>
                    <strong>{example.signal[lang]}.</strong>
                    <br />
                    {example.record[lang]}
                  </>
                }
                source={example.source[lang]}
                dark={dark}
                footer={
                  <button
                    className={s.openWorkspace}
                    type="button"
                    onClick={openFromPhone}
                  >
                    {id ? "Buka draf di workspace" : "Open draft in workspace"}
                    <Icon name="arrow" size={24} />
                  </button>
                }
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
