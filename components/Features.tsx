import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { ProductPhone, WorkspaceFrame } from "./ProductPreview";
import { Roll } from "./stage/Roll";
import { Stream } from "./stage/Stream";
import s from "./Features.module.css";

const features = [
  [
    "Agents",
    "Give each team its own agents. Collections checks overdue invoices and drafts reminders for your approval.",
    "Setiap tim punya agen sendiri. Agen Penagihan memeriksa tagihan yang lewat jatuh tempo dan menyiapkan pengingat untuk Anda setujui.",
  ],
  [
    "Chat",
    "Ask in English or Indonesian. Check the answer against the source or turn the figures into a chart.",
    "Tanyakan dalam bahasa Indonesia atau Inggris. Periksa sumber jawaban atau ubah angkanya menjadi grafik.",
  ],
  [
    "Dashboards",
    "Describe the figures you need. Nalar builds the dashboard and refreshes it as payments come in.",
    "Jelaskan angka yang ingin Anda pantau. Nalar membuat dasbor dan memperbaruinya setiap kali pembayaran masuk.",
  ],
  [
    "Documents",
    "Find the payment terms in a signed contract. Open the cited page to check the exact wording.",
    "Cari ketentuan pembayaran dalam kontrak. Buka halaman yang dirujuk untuk memeriksa bunyi pasalnya.",
  ],
  [
    "Automations",
    "Schedule a daily invoice check. Only exceptions that need your decision reach your inbox.",
    "Jadwalkan pemeriksaan tagihan setiap pagi. Hanya kasus yang memerlukan keputusan Anda yang masuk ke kotak masuk.",
  ],
  [
    "WhatsApp",
    "Ask about a customer in WhatsApp. The same access rules apply, so each team sees only its own accounts.",
    "Tanyakan status pelanggan lewat WhatsApp. Hak akses tetap sama seperti di aplikasi, jadi tiap tim hanya melihat pelanggan yang menjadi tanggung jawabnya.",
  ],
  [
    "Brain",
    "Nalar connects customer records, invoices and conversations as they change. Every team works from the same figures.",
    "Nalar menghubungkan data pelanggan, tagihan, dan percakapan setiap kali ada perubahan. Semua tim memakai angka yang sama.",
  ],
] as const;
type Translate = (a: string, b: string) => string;

function Example({
  index,
  t,
  ready,
}: {
  index: number;
  t: Translate;
  ready: boolean;
}) {
  const amount = t("Rp67 million", "Rp67 juta");
  const days = t("47 days overdue", "Terlambat 47 hari");
  const invoice = t("Invoice #4812", "Tagihan #4812");
  const draft = t(
    "Could you confirm when you’ll pay invoice #4812?",
    "Mohon konfirmasi jadwal pembayaran tagihan #4812.",
  );
  const [open, setOpen] = useState(false);
  const [source, chooseSource] = useState(1);
  const brainSources = [
    [
      "HubSpot",
      t("Customer account · PT Mitra Jaya", "Akun pelanggan · PT Mitra Jaya"),
      t("Payment contact · Finance team", "Kontak pembayaran · Tim Keuangan"),
    ],
    ["Accurate", invoice, amount + " · " + days],
    [
      "WhatsApp",
      t("Conversation with PT Mitra Jaya", "Percakapan dengan PT Mitra Jaya"),
      t(
        "Payment date awaiting confirmation",
        "Tanggal pembayaran menunggu konfirmasi",
      ),
    ],
  ];
  switch (index) {
    case 0:
      return (
        <>
          <header>
            <Icon name="file" />
            {t("Collections", "Penagihan")} · PT Mitra Jaya
          </header>
          <p>{draft}</p>
          <footer>
            <Icon name="shield" size={16} />
            {t("Draft awaiting approval", "Draf menunggu persetujuan")}
          </footer>
          <button
            type="button"
            className={s.inspect}
            aria-expanded={open}
            aria-controls="feature-record"
            onClick={() => setOpen(!open)}
          >
            {t("Review approval rules", "Cek aturan persetujuan")}{" "}
            <Icon name="down" size={16} />
          </button>
          <p className={s.record} id="feature-record" hidden={!open}>
            {t(
              "The finance lead reviews this reminder before it can be sent.",
              "Kepala keuangan meninjau pengingat ini sebelum dapat dikirim.",
            )}
          </p>
        </>
      );
    case 1: {
      const answer = t(
        "PT Mitra Jaya owes Rp67 million. Invoice #4812 is 47 days overdue.",
        "PT Mitra Jaya belum membayar Rp67 juta. Tagihan #4812 terlambat 47 hari.",
      );
      return (
        <>
          <header>
            {t("Who owes us the most?", "Tagihan siapa yang terbesar?")}
          </header>
          <p>
            <Stream text={answer} count={ready ? 50 : 0} />
          </p>
          <button
            type="button"
            className={s.inspect}
            aria-controls="feature-record"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name="file" size={16} /> Accurate · {invoice}{" "}
            <Icon name="down" size={16} />
          </button>
          <p className={s.record} id="feature-record" hidden={!open}>
            {amount} · {days}
          </p>
        </>
      );
    }
    case 2:
      return (
        <>
          <header>{t("Overdue receivables", "Piutang jatuh tempo")}</header>
          <div className={s.kpi}>
            <span>{t("Total · 3 accounts", "Total · 3 pelanggan")}</span>
            <strong>{t("Rp127 million", "Rp127 juta")}</strong>
          </div>
          {["PT Mitra Jaya", "PT Buana", "PT Surya"].map((name, i) => (
            <div className={s.bar} key={name}>
              {name}
              <span>
                <i style={{ width: [100, 60, 30][i] + "%" }} />
              </span>
              <b>
                Rp{[67, 40, 20][i]}
                {t("m", " jt")}
              </b>
            </div>
          ))}
          <footer>
            <Icon name="check" size={16} />
            {t("Updated", "Diperbarui")} 08:00 WIB
          </footer>
        </>
      );
    case 3:
      return (
        <>
          <header>
            <Icon name="file" />
            Mitra Jaya.pdf
          </header>
          <p>
            {t(
              "Which payment terms apply to invoice #4812?",
              "Apa ketentuan pembayaran untuk tagihan #4812?",
            )}
          </p>
          <button
            type="button"
            className={s.inspect}
            aria-controls="feature-record"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name="file" size={16} />{" "}
            {t("Open page 4 · Clause 6.2", "Buka halaman 4 · Pasal 6.2")}{" "}
            <Icon name="down" size={16} />
          </button>
          <div id="feature-record" className={s.document} hidden={!open}>
            <small>
              {t(
                "Sample contract · Payment terms",
                "Kontrak contoh · Ketentuan pembayaran",
              )}
            </small>
            <p className={s.quote}>
              {t("Payment is due", "Pembayaran wajib dilakukan dalam")}{" "}
              <mark>{t("within 30 days", "30 hari")}</mark>{" "}
              {t("of the invoice date.", "sejak tanggal tagihan.")}
            </p>
          </div>
        </>
      );
    case 4:
      return (
        <>
          <header>{t("Daily check", "Pemeriksaan harian")} · 07:00 WIB</header>
          <div className={s.task}>
            <Icon name="check" />
            {t("Invoices checked", "Tagihan diperiksa")}
            <b>24</b>
          </div>
          <div className={s.task}>
            <Icon name="branch" />
            {t("Over 45 days late", "Terlambat lebih dari 45 hari")}
            <b>1</b>
          </div>
          <button
            type="button"
            className={s.inspect}
            aria-controls="feature-record"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            07:00 WIB · {t("View run result", "Lihat hasil pemeriksaan")}{" "}
            <Icon name="down" size={16} />
          </button>
          <p className={s.record} id="feature-record" hidden={!open}>
            {invoice} ·{" "}
            {t(
              "Reminder draft awaiting Finance",
              "Draf pengingat menunggu tinjauan Keuangan",
            )}
          </p>
        </>
      );
    default:
      return (
        <>
          <header>
            <Icon name="branch" />
            PT Mitra Jaya · {invoice}
          </header>
          <div
            className={s.sources}
            role="group"
            aria-label={t("Choose a data source", "Pilih sumber data")}
          >
            {brainSources.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={source === i}
                aria-controls="brain-source"
                onClick={() => chooseSource(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div
            className={s.record}
            id="brain-source"
            key={source}
            aria-live="polite"
          >
            <strong>{brainSources[source][1]}</strong>
            <p>{brainSources[source][2]}</p>
          </div>
        </>
      );
  }
}
export default function Features({
  id,
  dark,
  reduced,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const [index, select] = useState(0);
  const t: Translate = (a, b) => (id ? b : a);
  const stage = useRef<HTMLDivElement>(null);
  const [seen, begin] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          begin(true);
          io.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);
  const [name, en, indo] = features[index];
  const screens = [
    t("Workspace · Approvals", "Workspace · Persetujuan"),
    "Nalar Chat · Web",
    t("Dashboard · Finance", "Dashboard · Keuangan"),
    t("Documents · Contract viewer", "Dokumen · Penampil kontrak"),
    t("Automations · Run history", "Otomasi · Riwayat eksekusi"),
    "WhatsApp",
    t("Brain · Connected records", "Brain · Data terhubung"),
  ];
  const label = t("Explore features", "Jelajahi fitur");
  return (
    <section id="features" className={"wrap section " + s.section}>
      <h2>
        {t("One invoice,", "Satu tagihan,")}{" "}
        <em>{t("seven views.", "tujuh sudut pandang.")}</em>
      </h2>
      <div className={s.layout}>
        <div className={s.list} role="group" aria-label={label}>
          {features.map(([title, english, indonesian], i) => (
            <div key={title}>
              <button
                aria-pressed={i === index}
                aria-controls="feature-example"
                onClick={() => select(i)}
              >
                <span className="mono" aria-hidden>
                  0{i + 1}
                </span>
                Nalar {title}
                <Icon name="arrow" size={20} />
              </button>
              {i === index && <p>{t(english, indonesian)}</p>}
            </div>
          ))}
        </div>
        <div className={s.mobile}>
          <select
            aria-label={label}
            value={index}
            onChange={(e) => select(Number(e.target.value))}
          >
            {features.map(([title], i) => (
              <option value={i} key={title}>
                0{i + 1}　Nalar {title}
              </option>
            ))}
          </select>
          <p>{t(en, indo)}</p>
        </div>
        <div
          id="feature-example"
          ref={stage}
          className={"ss-stage " + s.stage}
          data-mark={name}
          data-ready={seen}
          data-orange={index === 0}
        >
          <div className={s.meta}>
            <span className="mono">
              0<Roll>{String(index + 1)}</Roll> / 07
            </span>
            {t("Sample data", "Data contoh")}
          </div>
          {index === 5 ? (
            <div key={name} className={s.phoneScreen}>
              <ProductPhone
                title="Nalar"
                channel="WhatsApp"
                note={t("Sample data", "Data contoh")}
                message={t("Has Mitra Jaya paid?", "Mitra Jaya sudah bayar?")}
                reply={t(
                  "Not yet. Invoice #4812 · Rp67 million",
                  "Belum. Tagihan #4812 · Rp67 juta",
                )}
                source="Accurate · #4812"
                dark={dark}
              />
            </div>
          ) : (
            <WorkspaceFrame
              label={screens[index]}
              detail={t("Sample data", "Data contoh")}
              className={s.productWindow}
            >
              <div className={s.card} key={name}>
                <Example index={index} t={t} ready={seen || reduced} />
              </div>
            </WorkspaceFrame>
          )}
        </div>
      </div>
    </section>
  );
}
