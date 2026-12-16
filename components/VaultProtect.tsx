import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon";
import s from "./VaultProtect.module.css";

const base = "https://nalarx.com";
type Translate = (a: string, b: string) => string;
type State = "rw" | "ro" | "no";
type IconName = "check" | "file" | "lock" | "people" | "data" | "shield";

// Roles (rows) × data domains (columns). Each agent inherits the scope of the
// person it works for. All access values are illustrative.
const roles: [string, string][] = [
  ["Sales", "Penjualan"],
  ["Finance", "Keuangan"],
  ["Operations", "Operasional"],
  ["People", "SDM"],
];
const data: [string, string][] = [
  ["Payroll", "Gaji"],
  ["Ledger", "Buku besar"],
  ["Stock", "Stok"],
  ["Customers", "Pelanggan"],
];
const matrix: State[][] = [
  ["no", "no", "ro", "rw"],
  ["ro", "rw", "ro", "ro"],
  ["no", "ro", "rw", "no"],
  ["rw", "no", "no", "no"],
];
const stateIcon: Record<State, IconName> = { rw: "check", ro: "file", no: "lock" };
const stateLabel: Record<State, [string, string]> = {
  rw: ["Read + write", "Baca + tulis"],
  ro: ["Read only", "Baca saja"],
  no: ["No access", "Tanpa akses"],
};
const captions: [string, string][] = [
  [
    "Sales manages its own customers. Payroll and the ledger stay out of reach.",
    "Penjualan mengurus pelanggannya sendiri. Data gaji dan buku besar tak terjangkau.",
  ],
  [
    "Finance writes the ledger. Payroll stays read-only.",
    "Keuangan mengelola buku besar. Data gaji hanya bisa dibaca.",
  ],
  [
    "Operations updates stock. Payroll and customer records stay out of reach.",
    "Operasional memperbarui stok. Data gaji dan pelanggan tak terjangkau.",
  ],
  [
    "People owns payroll. Ledger, stock and customers stay out of scope.",
    "SDM mengelola data gaji. Buku besar, stok, dan pelanggan di luar jangkauan.",
  ],
];
const audits: [string, string][] = [
  [
    "09:14 · Sales agent requested Payroll → denied, logged",
    "09.14 · Agen Penjualan meminta Data gaji → ditolak, tercatat",
  ],
  [
    "09:20 · Finance agent posted to Ledger → approved, logged",
    "09.20 · Agen Keuangan memperbarui Buku besar → disetujui, tercatat",
  ],
  [
    "09:05 · Ops agent drafted a transfer → awaiting approval, logged",
    "09.05 · Agen Operasional menyusun transfer → menunggu persetujuan, tercatat",
  ],
  [
    "09:31 · People agent viewed Payroll → allowed, logged",
    "09.31 · Agen SDM melihat Data gaji → diizinkan, tercatat",
  ],
];
const points: [IconName, string, string, string, string][] = [
  [
    "data",
    "Private deployment",
    "Infrastruktur privat",
    "Your data stays on the servers or cloud you choose in Indonesia. Nalar never uses it to train models.",
    "Data tetap di server atau cloud pilihan Anda di Indonesia. Nalar tidak melatih model dengan data Anda.",
  ],
  [
    "people",
    "Role-based access",
    "Akses sesuai peran",
    "A regional manager sees their region. Payroll stays with the people authorized to see it.",
    "Manajer wilayah melihat data wilayahnya. Hanya petugas berwenang yang dapat mengakses data gaji.",
  ],
  [
    "lock",
    "Human approvals",
    "Persetujuan manusia",
    "You decide who signs off before an agent sends a message or changes a record.",
    "Anda menentukan siapa yang menyetujui pesan atau perubahan data sebelum agen bertindak.",
  ],
  [
    "shield",
    "Audit history",
    "Riwayat audit",
    "Trace each action back to its request, source and approval in your environment.",
    "Telusuri permintaan, sumber, dan persetujuan setiap tindakan di lingkungan Anda.",
  ],
];

export default function VaultProtect({
  id,
  dark,
  reduced,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const t: Translate = (a, b) => (id ? b : a);
  const [active, setActive] = useState(0);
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
      { threshold: 0.2 },
    );
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section id="enterprise" className={"wrap section " + s.section}>
      <div className={s.layout}>
        <div className={s.introTop}>
          <p className={s.eyebrow}>
            <span className="mono">Vault</span>
          </p>
          <h2>
            {t("How Vault", "Cara Vault")}
            <br />
            <em>{t("protects your data.", "melindungi data.")}</em>
          </h2>
          <p className={s.lede}>
            {t(
              "Every agent inherits the permissions of the person it works for — enforced on every query and every action, in your environment.",
              "Setiap agen mewarisi hak akses orang yang dilayaninya — ditegakkan di setiap kueri dan tindakan, di lingkungan Anda.",
            )}
          </p>
          <a href={base + "/platform"} className={"textlink " + s.govLink}>
            {t("Explore governance", "Pelajari tata kelola")}
            <Icon name="out" size={16} />
          </a>
        </div>

        <div
          ref={stage}
          className={"ss-stage " + s.stage}
          data-ready={seen}
        >
          <div className={s.meta}>
            <span className="mono">Vault · {t("Who sees what", "Siapa melihat apa")}</span>
            <span>{t("Sample data", "Data contoh")}</span>
          </div>

          <div className={s.grid} role="group" aria-label={t("Access by role", "Akses per peran")}>
            <div className={s.grow}>
              <span className={s.rolehead}>{t("Role", "Peran")}</span>
              {data.map(([en, bi]) => (
                <span key={en} className={s.dcol}>
                  {t(en, bi)}
                </span>
              ))}
            </div>
            {roles.map(([ren, rid], r) => (
              <div className={s.grow} key={ren} data-active={r === active}>
                <button
                  className={s.rbtn}
                  aria-pressed={r === active}
                  onClick={() => setActive(r)}
                >
                  {t(ren, rid)}
                </button>
                {matrix[r].map((st, c) => (
                  <span
                    key={c}
                    className={s.cell}
                    data-state={st}
                    style={{ ["--i" as string]: String(r * 4 + c) }}
                  >
                    <Icon name={stateIcon[st]} size={16} />
                    <span className={s.clab}>{t(stateLabel[st][0], stateLabel[st][1])}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className={s.mview}>
            <div className={s.chips} role="group" aria-label={t("Choose a role", "Pilih peran")}>
              {roles.map(([ren, rid], r) => (
                <button
                  key={ren}
                  className={s.chip}
                  aria-pressed={r === active}
                  onClick={() => setActive(r)}
                >
                  {t(ren, rid)}
                </button>
              ))}
            </div>
            <ul className={s.mlist}>
              {matrix[active].map((st, c) => (
                <li key={c} className={s.mrow} data-state={st}>
                  <span className={s.mname}>{t(data[c][0], data[c][1])}</span>
                  <span className={s.mstate}>
                    <Icon name={stateIcon[st]} size={16} />
                    {t(stateLabel[st][0], stateLabel[st][1])}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.legend} aria-hidden>
            {(["rw", "ro", "no"] as State[]).map((st) => (
              <span key={st} className={s.lg}>
                <Icon name={stateIcon[st]} size={14} />
                {t(stateLabel[st][0], stateLabel[st][1])}
              </span>
            ))}
          </div>

          <p className={s.caption} aria-live="polite">
            <span key={"c" + active} className={s.swap}>
              {t(captions[active][0], captions[active][1])}
            </span>
          </p>
          <p className={s.log}>
            <span key={"l" + active} className={s.swap}>
              {t(audits[active][0], audits[active][1])}
            </span>
          </p>
        </div>

        <div className={s.introBottom}>
          <ul className={s.points}>
            {points.map(([icon, en_t, id_t, en_d, id_d], i) => (
              <li key={i} className={s.point}>
                <Icon name={icon} size={18} />
                <span>
                  <b>{t(en_t, id_t)}</b>
                  <small>{t(en_d, id_d)}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
