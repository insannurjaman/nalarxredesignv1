import { publicAsset } from "../lib/public-asset";
import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import ParticleArt from "./ParticleArt";
import { agentInks } from "../lib/agentColors.mjs";
import { plate } from "../lib/portraits";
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
          <footer>
            <Icon name="file" size={16} />
            Accurate · {invoice}
          </footer>
        </>
      );
    }
    case 2:
      return (
        <>
          <header>{t("Overdue receivables", "Piutang jatuh tempo")}</header>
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
          <p className={s.quote}>
            {t("Payment is due", "Pembayaran wajib dilakukan dalam")}{" "}
            <mark>{t("within 30 days", "30 hari")}</mark>{" "}
            {t("of the invoice date.", "sejak tanggal tagihan.")}
          </p>
          <footer>{t("Page 4 · Clause 6.2", "Halaman 4 · Pasal 6.2")}</footer>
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
          <footer>
            {invoice} · {t("Review needed", "Perlu ditinjau")}
          </footer>
        </>
      );
    case 5:
      return (
        <>
          <header>
            <Icon name="shield" size={16} />
            {t("Finance team", "Tim Keuangan")} · WhatsApp
          </header>
          <div className={s.bubble}>
            {t("Has Mitra Jaya paid?", "Mitra Jaya sudah bayar?")}
          </div>
          <div className={s.answer}>
            {t("Not yet.", "Belum.")} {invoice} · {amount}
            <small>08:15</small>
          </div>
        </>
      );
    default:
      return (
        <>
          <header>
            <Icon name="branch" />
            PT Mitra Jaya · {invoice}
          </header>
          <div className={s.sources}>
            <span>HubSpot</span>
            <span>Accurate</span>
            <span>WhatsApp</span>
          </div>
          <footer>
            {amount} · {days}
          </footer>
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
  const form = index === 0 ? 1 : index === 6 ? 0 : index + 2;
  const art = form < 3 ? form : form + agentInks.length;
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
          <div className={s.art}>
            <ParticleArt
              index={art}
              dark={dark}
              reduced={reduced}
              mask={
                "url(" +
                (form < 3
                  ? plate(form)
                  : publicAsset(`/portraits/feature-${form}.webp`)) +
                ")"
              }
            />
          </div>
          <div className={s.card} key={name} aria-live="polite">
            <Example index={index} t={t} ready={seen || reduced} />
          </div>
        </div>
      </div>
    </section>
  );
}
