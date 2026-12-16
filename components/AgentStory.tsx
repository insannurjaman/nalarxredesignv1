import { useReducedMotion } from "./stage/reduced-motion";
import { useEffect, useRef, useState } from "react";
import { agents } from "./agents";
import { Stream } from "./stage/Stream";
import { Icon } from "./Icon";
import s from "./Workers.module.css";

type Role = (typeof agents)[number]["name"][0];
type Evidence = {
  title: string;
  view: "timeline" | "bars" | "ledger" | "slots";
  rows: [string, string, number?][];
};

function example(role: Role, id: boolean) {
  const t = (en: string, indo: string) => (id ? indo : en);
  const days = t("days", "hari");
  const million = t("m", " jt");
  const data: Record<Role, Evidence> = {
    Sales: {
      title: "PT Sinar Abadi",
      view: "timeline",
      rows: [
        [t("Delivery inquiry", "Tanya pengiriman"), t("Yesterday", "Kemarin")],
        [t("Quote expires", "Penawaran berakhir"), t("Tomorrow", "Besok")],
      ],
    },
    Pricing: {
      title: t("Discount check", "Pemeriksaan diskon"),
      view: "bars",
      rows: [
        [t("Team limit", "Batas tim"), "10%", 10],
        [t("Requested", "Permintaan"), "12%", 12],
      ],
    },
    Marketing: {
      title: t("Cost per order", "Biaya per pesanan"),
      view: "bars",
      rows: [
        [t("Campaign A", "Kampanye A"), t("Rp24,000", "Rp24.000"), 24],
        [t("Campaign B", "Kampanye B"), t("Rp32,000", "Rp32.000"), 32],
      ],
    },
    Collections: {
      title: t("Open invoices", "Tagihan terbuka"),
      view: "ledger",
      rows: [
        ["#4812 · PT Mitra Jaya", "47 " + days],
        ["#4827 · PT Buana", "16 " + days],
        ["#4850 · PT Surya", "8 " + days],
      ],
    },
    Accounting: {
      title: t("Bank reconciliation", "Rekonsiliasi bank"),
      view: "bars",
      rows: [
        [t("Matched", "Cocok"), "28", 28],
        [t("No invoice ID", "Tanpa no. tagihan"), "2", 2],
      ],
    },
    Delivery: {
      title: t("B-07 · Revised route", "B-07 · Usulan rute"),
      view: "timeline",
      rows: [
        [t("Bandung arrival", "Tiba di Bandung"), "14:40 WIB"],
        [t("Receiving closes", "Batas penerimaan"), "15:00 WIB"],
      ],
    },
    "Field team": {
      title: t("Depok · Visit log", "Depok · Kunjungan"),
      view: "ledger",
      rows: [
        ["Margonda", t("No check-in", "Belum lapor")],
        ["Beji", t("No check-in", "Belum lapor")],
        ["Cimanggis", "09:45 WIB"],
      ],
    },
    Reporting: {
      title: t("Weekly revenue change", "Perubahan omzet mingguan"),
      view: "bars",
      rows: [
        ["Bekasi", "−Rp45" + million, 45],
        ["Bandung", "−Rp15" + million, 15],
        [t("Other regions", "Wilayah lain"), "−Rp20" + million, 20],
      ],
    },
    Inventory: {
      title: t("SKU-A14 · Stock left", "SKU-A14 · Sisa stok"),
      view: "bars",
      rows: [
        ["Bekasi", "4 " + days, 4],
        ["Surabaya", "18 " + days, 18],
      ],
    },
    Procurement: {
      title: t("Bandung · Arrival dates", "Bandung · Jadwal tiba"),
      view: "ledger",
      rows: [
        [t("Supplier A", "Pemasok A"), t("Thursday", "Kamis")],
        [t("Supplier B", "Pemasok B"), t("Next Monday", "Senin depan")],
      ],
    },
    Payroll: {
      title: t("Semarang · Pending overtime", "Semarang · Pengajuan lembur"),
      view: "bars",
      rows: [
        [t("Night shift", "Sif malam"), "2", 2],
        [t("Morning shift", "Sif pagi"), "1", 1],
      ],
    },
    Recruiting: {
      title: t("Thursday · Interview slots", "Kamis · Jadwal wawancara"),
      view: "slots",
      rows: [
        ["09:00", "WIB"],
        ["11:00", "WIB"],
        ["14:00", "WIB"],
      ],
    },
  };
  return data[role];
}

export function AgentStory({ index, id }: { index: number; id: boolean }) {
  const reduced = useReducedMotion();
  const agent = agents[index],
    l = id ? 1 : 0;
  const { title, view, rows } = example(agent.name[0], id);
  const max = Math.max(...rows.map((row) => row[2] ?? 1));
  const stage = useRef<HTMLDivElement>(null);
  const [started, start] = useState(false);
  const [count, show] = useState(0);
  const reply = agent.reply[l];
  const words = reply.split(" ").length;
  useEffect(() => {
    if (reduced || started || !stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [reduced, started]);
  useEffect(() => {
    if (!started || reduced || count >= words) return;
    const timer = setTimeout(() => show(count + 1), count === 0 ? 1250 : 55);
    return () => clearTimeout(timer);
  }, [count, started, reduced, words]);
  const ready = reduced || count >= words;
  return (
    <div className={s.response}>
      <h3>{agent.question[l]}</h3>
      <div
        className={"ss-stage " + s.stage}
        ref={stage}
        data-mark={ready ? "result" : started ? "checking" : "waiting"}
      >
        <div className={s.record}>
          <div className={s.recordHead}>
            <strong>{title}</strong>
            <small>{agent.source}</small>
          </div>
          <div className={s[view]}>
            {rows.map(([label, value, n]) => (
              <div className={s.row} key={label}>
                <span>{label}</span>
                {n !== undefined && (
                  <i aria-hidden>
                    <i style={{ width: (n / max) * 100 + "%" }} />
                  </i>
                )}
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
        <blockquote>
          <Stream text={reply} count={reduced ? words : count} />
        </blockquote>
      </div>
      <details
        onToggle={(event) => {
          if (event.currentTarget.open) show(words);
        }}
      >
        <summary>
          <Icon name="branch" size={16} />
          {agent.action[l]}
          <Icon name="down" size={15} />
        </summary>
        <p>{agent.result[l]}</p>
      </details>
    </div>
  );
}
