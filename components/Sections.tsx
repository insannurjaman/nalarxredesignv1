import { publicAsset } from "../lib/public-asset";
import { useState } from "react";
import { Icon } from "./Icon";
import { WorkspaceFrame } from "./ProductPreview";
import VaultProtect from "./VaultProtect";
import s from "./Sections.module.css";
const base = "https://nalarx.com";
export default function Sections({
  id,
  dark,
  reduced,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const [sector, select] = useState(0);
  const t = (en: string, bahasa: string) => (id ? bahasa : en);
  const sectors = [
    [
      "fmcg",
      t("FMCG & distribution", "FMCG & distribusi"),
      t(
        "Spot stockouts across warehouses and prepare a restock before the next delivery run.",
        "Deteksi risiko kehabisan stok di seluruh gudang dan siapkan pengisian sebelum pengiriman berikutnya.",
      ),
    ],
    [
      "retail",
      t("Retail", "Ritel"),
      t(
        "Reconcile sales and returns from Shopee, Tokopedia and physical stores in a single report.",
        "Rekonsiliasi penjualan dan retur dari Shopee, Tokopedia, serta toko fisik dalam satu laporan.",
      ),
    ],
    [
      "banking",
      t("Banking", "Perbankan"),
      t(
        "Bring repayment history and supporting documents into a credit review for an authorized analyst.",
        "Satukan riwayat pembayaran dan dokumen pendukung untuk ditinjau analis kredit yang berwenang.",
      ),
    ],
    [
      "plantation",
      t("Plantation", "Perkebunan"),
      t(
        "Compare harvest records with truck schedules to catch delays between the field and the mill.",
        "Bandingkan catatan panen dengan jadwal truk untuk mendeteksi keterlambatan dari kebun ke pabrik.",
      ),
    ],
    [
      "mining",
      t("Mining", "Pertambangan"),
      t(
        "Compare haul times with shift targets and flag delays for the operations lead.",
        "Bandingkan waktu angkut dengan target sif dan laporkan keterlambatan ke kepala operasional.",
      ),
    ],
    [
      "telco",
      t("Telecommunications", "Telekomunikasi"),
      t(
        "Turn site alarms into field tickets with the service history attached for the assigned crew.",
        "Ubah alarm lokasi menjadi tiket kerja beserta riwayat layanan untuk tim lapangan.",
      ),
    ],
  ];
  const industryOutput = [
    [
      "Odoo · Inventory",
      "Gudang Bekasi · SKU-A14",
      t("Restock draft · 120 units", "Draf pengisian · 120 unit"),
    ],
    [
      "Shopee · Tokopedia · POS",
      t("Weekly sales reconciliation", "Rekonsiliasi penjualan mingguan"),
      t("Returns matched to orders", "Retur dicocokkan dengan pesanan"),
    ],
    [
      t("Credit records", "Catatan kredit"),
      t("Applicant review · CR-104", "Tinjauan pemohon · CR-104"),
      t(
        "Repayment history ready for review",
        "Riwayat pembayaran siap ditinjau",
      ),
    ],
    [
      t("Harvest log · Fleet schedule", "Log panen · Jadwal armada"),
      t("Mill delivery · Truck 12", "Pengiriman ke pabrik · Truk 12"),
      t("Schedule mismatch flagged", "Selisih jadwal terdeteksi"),
    ],
    [
      t("Dispatch log", "Log pengangkutan"),
      t("Shift B · Haul cycle", "Sif B · Siklus angkut"),
      t(
        "Delay flagged for operations lead",
        "Keterlambatan ditandai untuk kepala operasional",
      ),
    ],
    [
      t("Site alarm · Ticket history", "Alarm situs · Riwayat tiket"),
      t("Site JKT-12 · Field ticket", "Lokasi JKT-12 · Tiket lapangan"),
      t("Draft ready for dispatch", "Draf siap diteruskan ke tim lapangan"),
    ],
  ][sector];
  return (
    <>
      <section className="section wrap" id="industries">
        <div className={s.row}>
          <h2>
            {t("Nalar in", "Nalar di")}{" "}
            <em>{t("your industry.", "industri Anda.")}</em>
          </h2>
          <a className="textlink" href={base + "/case"}>
            {t("Explore use cases", "Lihat studi kasus")}
            <Icon name="out" size={16} />
          </a>
        </div>
        <div className={"grid " + s.industries}>
          <div className={s.industryScene}>
            <div className={s.photo}>
              <img
                key={sector}
                src={publicAsset(`/industry/${sectors[sector][0]}.jpg`)}
                fetchPriority="low"
                alt={sectors[sector][1]}
              />
            </div>
            <WorkspaceFrame
              className={s.industryWindow}
              label={t("Workspace · Activity", "Workspace · Aktivitas")}
              detail={t("Pilot data example", "Contoh data pilot")}
            >
              <div className={s.industryRecord} key={sector} aria-live="polite">
                <Icon name="file" size={18} />
                <div>
                  <small>{industryOutput[0]}</small>
                  <strong>{industryOutput[1]}</strong>
                  <p>{industryOutput[2]}</p>
                </div>
              </div>
            </WorkspaceFrame>
          </div>
          <div>
            {sectors.map(([, name, description], i) => (
              <div className={s.sector} key={i}>
                <button
                  aria-expanded={sector === i}
                  aria-controls={"sector-" + i}
                  onClick={() => select(i)}
                >
                  {name}
                  <Icon name={sector === i ? "minus" : "plus"} size={21} />
                </button>
                <p hidden={sector !== i} id={"sector-" + i}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <VaultProtect id={id} dark={dark} reduced={reduced} />
    </>
  );
}

export function FAQ({ id }: { id: boolean }) {
  const t = (en: string, bahasa: string) => (id ? bahasa : en);
  const faqLinks = [
    ["#pilot", t("See the pilot", "Lihat rencana pilot")],
    ["#pilot", t("See the setup stages", "Lihat tahap penyiapan")],
    ["#use-cases", t("See a WhatsApp example", "Lihat contoh WhatsApp")],
    [
      "#enterprise",
      t("See Vault access controls", "Lihat kontrol akses Vault"),
    ],
    ["#pilot", t("Plan a first workflow", "Lihat rencana alur kerja")],
    [base + "/beta", t("Join the beta waitlist", "Daftar akses beta")],
  ];
  const faq = [
    [
      t(
        "Can we start with one department?",
        "Bisakah kami mulai dari satu divisi?",
      ),
      t(
        "Yes. Pick one recurring decision, agree on how to measure it, and connect the systems that team already uses. You can add other teams later.",
        "Bisa. Pilih satu keputusan rutin, tetapkan ukuran keberhasilannya, dan hubungkan sistem tim. Divisi lain dapat ditambahkan kemudian.",
      ),
    ],
    [
      t("How long does setup take?", "Berapa lama proses penyiapan?"),
      t(
        "Nalar typically plans four to eight weeks for the first department, including integration, testing and a period working alongside your team.",
        "Nalar biasanya merencanakan empat hingga delapan minggu untuk divisi pertama, termasuk integrasi, pengujian, dan pendampingan tim.",
      ),
    ],
    [
      t(
        "Can employees use Bahasa Indonesia?",
        "Bisakah karyawan memakai bahasa Indonesia?",
      ),
      t(
        "Yes. Teams can ask questions in English or Bahasa Indonesia on the web or through WhatsApp.",
        "Bisa. Tim dapat bertanya dalam bahasa Indonesia atau Inggris melalui web atau WhatsApp.",
      ),
    ],
    [
      t(
        "Does Nalar use our data to train AI models?",
        "Apakah Nalar memakai data kami untuk melatih model AI?",
      ),
      t(
        "No. Nalar does not use your company data to train models. Deployment and access settings are agreed with your IT team.",
        "Tidak. Nalar tidak menggunakan data perusahaan untuk melatih model. Pengaturan infrastruktur dan akses disepakati dengan tim TI Anda.",
      ),
    ],
    [
      t("How is Nalar priced?", "Bagaimana biaya Nalar ditentukan?"),
      t(
        "Pricing depends on the departments and agents you run. The team scopes a proposal around your first workflow.",
        "Biaya bergantung pada divisi dan agen yang digunakan. Tim menyusun penawaran sesuai alur kerja pertama Anda.",
      ),
    ],
    [
      t("How do I get access?", "Bagaimana cara mendapatkan akses?"),
      t(
        "Nalar is in closed beta. Join the waitlist and the team will review your request.",
        "Nalar dalam tahap beta tertutup. Daftar antrean dan tim akan meninjau permintaan Anda.",
      ),
    ],
  ];
  return (
    <>
      <section className="section wrap" id="industries">
        <div className={s.row}>
          <h2>
            {t("Nalar in", "Nalar di")}{" "}
            <em>{t("your industry.", "industri Anda.")}</em>
          </h2>
          <a className="textlink" href={base + "/case"}>
            {t("Explore use cases", "Lihat studi kasus")}
            <Icon name="out" size={16} />
          </a>
        </div>
        <div className={"grid " + s.industries}>
          <div className={s.industryScene}>
            <div className={s.photo}>
              <img
                key={sector}
                src={publicAsset(`/industry/${sectors[sector][0]}.jpg`)}
                fetchPriority="low"
                alt={sectors[sector][1]}
              />
            </div>
            <WorkspaceFrame
              className={s.industryWindow}
              label={t("Workspace · Activity", "Workspace · Aktivitas")}
              detail={t("Sample data", "Data contoh")}
            >
              <div className={s.industryRecord} key={sector} aria-live="polite">
                <Icon name="file" size={18} />
                <div>
                  <small>{industryOutput[0]}</small>
                  <strong>{industryOutput[1]}</strong>
                  <p>{industryOutput[2]}</p>
                </div>
              </div>
            </WorkspaceFrame>
          </div>
          <div>
            {sectors.map(([, name, description], i) => (
              <div className={s.sector} key={i}>
                <button
                  aria-expanded={sector === i}
                  aria-controls={"sector-" + i}
                  onClick={() => select(i)}
                >
                  {name}
                  <Icon name={sector === i ? "minus" : "plus"} size={21} />
                </button>
                <p hidden={sector !== i} id={"sector-" + i}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <VaultProtect id={id} dark={dark} reduced={reduced} />
      <section className="section wrap grid" id="faq">
        <h2 className={s.title}>
          {t("Common", "Pertanyaan")}
          <br />
          <em>{t("questions.", "umum.")}</em>
        </h2>
        <div className={s.faq}>
          {faq.map(([q, a], i) => (
            <details key={i} name="faq">
              <summary>
                {q}
                <Icon name="plus" size={21} />
              </summary>
              <p>
                {a} <a href={faqLinks[i][0]}>{faqLinks[i][1]}</a>
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
