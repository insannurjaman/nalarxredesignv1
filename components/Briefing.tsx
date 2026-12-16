import { WorkspaceBar } from "./ProductPreview";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Stream } from "./stage/Stream";
import s from "./Briefing.module.css";

export default function Briefing({
  id,
  reduced,
}: {
  id: boolean;
  reduced: boolean;
}) {
  const t = (a: string, b: string) => (id ? b : a);
  const [step, setStep] = useState(0),
    [decision, decide] = useState(""),
    [count, show] = useState(100);
  const content = useRef<HTMLDivElement>(null);
  const steps = [
    [
      t("Regional sales", "Penjualan daerah"),
      t("How are we doing this morning?", "Bagaimana kinerja kita pagi ini?"),
      t(
        "Sales reached Rp 4.8 billion this month. West Java leads with half of total revenue.",
        "Penjualan bulan ini mencapai Rp4,8 miliar. Jawa Barat menyumbang separuh dari total pendapatan.",
      ),
      "SAP · Google Sheets",
    ],
    [
      t("Overdue payments", "Tagihan jatuh tempo"),
      t("What needs my attention?", "Apa yang perlu saya perhatikan?"),
      t(
        "Two invoices are overdue. PT Mitra Jaya has the oldest balance, outstanding for 47 days.",
        "Dua tagihan sudah lewat jatuh tempo. Saldo terlama berasal dari PT Mitra Jaya, tertunggak 47 hari.",
      ),
      "Accurate",
    ],
    [
      t("Stock levels", "Persediaan"),
      t("Do we have enough stock?", "Apakah stok kita cukup?"),
      t(
        "Bekasi has four days of stock left. Surabaya has enough to cover a transfer of 120 units.",
        "Stok Bekasi tersisa untuk empat hari. Surabaya memiliki stok untuk mengirim 120 unit.",
      ),
      "Odoo",
    ],
    [
      t("Recommended actions", "Rekomendasi"),
      t("What should we do next?", "Apa langkah selanjutnya?"),
      t(
        "I’ve prepared a transfer request and two payment reminders. Both need a manager’s review.",
        "Saya menyiapkan permintaan transfer dan dua pengingat pembayaran. Keduanya perlu ditinjau manajer.",
      ),
      t("Finance · Operations", "Keuangan · Operasional"),
    ],
    [
      t("Your approval", "Persetujuan Anda"),
      t("Show me the stock transfer.", "Tampilkan transfer stok."),
      t(
        "Review the proposed transfer before it goes to the warehouse team.",
        "Tinjau usulan transfer sebelum diteruskan ke tim gudang.",
      ),
      t("Odoo · Draft", "Odoo · Draf"),
    ],
  ];
  const rows = [
    [
      [t("West Java", "Jawa Barat"), "2,4", 100],
      [t("East Java", "Jawa Timur"), "1,6", 66.67],
      [t("Central Java", "Jawa Tengah"), "0,8", 33.33],
    ],
    [
      ["PT Mitra Jaya", "Rp 67.000.000"],
      ["PT Sinar Abadi", "Rp 23.500.000"],
    ],
    [
      ["Bekasi", t("4 days", "4 hari")],
      ["Surabaya", t("18 days", "18 hari")],
    ],
    [
      [
        t("Transfer 120 units", "Transfer 120 unit"),
        t("Draft ready", "Draf siap"),
      ],
      [
        t("Remind two customers", "Ingatkan dua pelanggan"),
        t("Drafts ready", "Draf siap"),
      ],
    ],
  ];
  const go = (i: number) => {
    decide("");
    setStep(i);
  };
  const answer = steps[step][2];
  useEffect(() => {
    if (reduced) {
      show(100);
      return;
    }
    let active = true,
      cleanup = () => {};
    import("gsap")
      .then(({ gsap }) => {
        if (!active || !content.current) return;
        const state = { n: 0 };
        const motion = gsap
          .timeline()
          .fromTo(
            content.current,
            { opacity: 0.3, y: 5 },
            {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              duration: 0.32,
              clearProps: "transform,opacity",
            },
            0,
          )
          .to(
            state,
            {
              n: answer.split(" ").length,
              duration: 0.85,
              ease: "none",
              onUpdate: () => show(Math.ceil(state.n)),
            },
            0,
          );
        cleanup = () => {
          motion.revert();
        };
      })
      .catch(() => show(100));
    return () => {
      active = false;
      cleanup();
    };
  }, [answer, reduced]);

  return (
    <section className="section" id="briefing">
      <div className={"wrap grid " + s.layout}>
        <div className={s.intro} id="observability">
          <h2>
            {t("Your company,", "Bisnis Anda,")}
            <br />
            <em>{t("before 9 am.", "sebelum pukul 9.")}</em>
          </h2>
          <p>
            {t(
              "Ask one question. Nalar checks across teams and brings the decisions that need you into one briefing.",
              "Ajukan satu pertanyaan. Nalar memeriksa data lintas divisi dan merangkum keputusan yang memerlukan perhatian Anda.",
            )}
          </p>
          <div className={s.steps}>
            {steps.map(([label], i) => (
              <button key={i} aria-pressed={i === step} onClick={() => go(i)}>
                <span className="mono" aria-hidden="true">
                  0{i + 1}
                </span>
                {label}
                <Icon name="arrow" />
              </button>
            ))}
          </div>
        </div>
        <div className={s.stage}>
          <div className={s.example}>
            <WorkspaceBar
              label={t(
                "Dashboard · Morning briefing",
                "Dashboard · Ringkasan pagi",
              )}
              detail="08:15 WIB"
            />
            <div className={s.inside} ref={content} aria-live="polite">
              <div className={s.metric} key={step}>
                <span>{steps[step][0]}</span>
                <strong>
                  {
                    [
                      t("Rp4.8 billion", "Rp4,8 miliar"),
                      t("2 overdue", "2 tagihan"),
                      t("4 days in Bekasi", "Bekasi · 4 hari"),
                      t("3 drafts", "3 draf"),
                      t("120 units", "120 unit"),
                    ][step]
                  }
                </strong>
              </div>
              <div className={s.question}>{steps[step][1]}</div>
              <div className={s.message}>
                <Stream text={answer} count={count} />
              </div>
              {step < 4 ? (
                <div className={s.rows}>
                  {rows[step].map(([label, value, bar]) => (
                    <div key={label}>
                      <span>{label}</span>
                      {bar ? (
                        <>
                          <div className={s.bar}>
                            <i style={{ width: bar + "%" }} />
                          </div>
                          <b>
                            Rp {id ? value : String(value).replace(",", ".")}{" "}
                            {id ? "M" : "B"}
                          </b>
                        </>
                      ) : (
                        <b>{value}</b>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={s.review}>
                  <strong>
                    Surabaya <Icon name="arrow" size={16} /> Bekasi
                  </strong>
                  <span>120 {id ? "unit" : "units"} · SKU-A14</span>
                  {decision ? (
                    <div role="status">
                      <Icon name="check" />
                      {decision === "yes"
                        ? t("Approved in preview", "Disetujui di pratinjau")
                        : t("On hold in preview", "Ditunda di pratinjau")}
                    </div>
                  ) : (
                    <div>
                      <button onClick={() => decide("yes")}>
                        {t("Approve", "Setujui")}
                      </button>
                      <button onClick={() => decide("no")}>
                        {t("Hold", "Tunda")}
                      </button>
                    </div>
                  )}
                </div>
              )}
              <p className={s.source}>
                <Icon name="file" size={15} />
                {steps[step][3]}
              </p>
            </div>
          </div>
          <div className={s.navigation}>
            <span>{t("Sample data", "Data contoh")}</span>
            <button
              aria-label={t("Previous step", "Sebelumnya")}
              onClick={() => go(step - 1)}
              disabled={step === 0}
            >
              <Icon name="back" size={16} />
            </button>
            <span className="mono">
              {step + 1} / {steps.length}
            </span>
            <button
              aria-label={t("Next step", "Selanjutnya")}
              disabled={step === 4}
              onClick={() => go(step + 1)}
            >
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
