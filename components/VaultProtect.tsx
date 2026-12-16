import { useState, useEffect, useRef } from "react";
import { WorkspaceFrame } from "./ProductPreview";
import { Icon } from "./Icon";
import { plate } from "../lib/portraits";
import { publicAsset } from "../lib/public-asset";
import s from "./VaultProtect.module.css";

const roles = [
  {
    name: ["Sales", "Penjualan"],
    agent: 0,
    result: ["Access denied", "Akses ditolak"],
    icon: "lock",
  },
  {
    name: ["Finance", "Keuangan"],
    agent: 4,
    result: ["Read only", "Hanya baca"],
    icon: "file",
  },
  {
    name: ["HR", "SDM"],
    agent: 10,
    result: ["Read and edit", "Baca dan edit"],
    icon: "check",
  },
] as const;

export default function VaultProtect({
  id,
  dark,
  reduced,
}: {
  id: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const t = (a: string, b: string) => (id ? b : a);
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
      { threshold: 0.45 },
    );
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);
  const role = roles[active];
  const name = role.name[Number(id)];
  const result = role.result[Number(id)];
  const payroll = t("Payroll", "Data gaji");
  return (
    <section id="enterprise" className={"wrap section " + s.section}>
      <div className={s.intro}>
        <span className="mono">Vault</span>
        <h2>
          {t("How Vault", "Cara Vault")}
          <br />
          <em>{t("protects your data.", "melindungi data.")}</em>
        </h2>
        <p>
          {t(
            "Your AI agents can only access what you can. Choose a team to see who can open payroll records.",
            "Agen AI mengikuti hak akses Anda. Pilih tim untuk melihat siapa yang bisa membuka data gaji.",
          )}
        </p>
        <details>
          <summary>
            {t("Where does my data stay?", "Di mana data saya disimpan?")}
            <Icon name="down" size={16} />
          </summary>
          <p>
            {t(
              "On your chosen servers or cloud in Indonesia. Nalar never uses your data to train models. You decide which actions need human approval.",
              "Di server atau cloud pilihan Anda di Indonesia. Nalar tidak menggunakan data Anda untuk melatih model. Anda menentukan tindakan yang perlu persetujuan manusia.",
            )}
          </p>
        </details>
        <a className="textlink" href="https://nalarx.com/platform">
          {t("Explore governance", "Pelajari tata kelola")}
          <Icon name="out" size={16} />
        </a>
      </div>
      <div
        ref={stage}
        className={"ss-stage " + s.stage}
        data-dark={dark}
        data-run={seen && !reduced}
        data-blocked={active === 0}
      >
        <WorkspaceFrame
          label={t("Vault · Access", "Vault · Akses")}
          detail={t("Sample data", "Data contoh")}
        >
          <div
            className={s.roles}
            role="group"
            aria-label={t("Choose a team", "Pilih tim")}
          >
            {roles.map(({ name }, i) => (
              <button
                key={name[0]}
                aria-pressed={active === i}
                onClick={() => {
                  begin(true);
                  setActive(i);
                }}
              >
                {name[Number(id)]}
              </button>
            ))}
          </div>
          <div key={active}>
            <div className={s.scene} aria-hidden>
              <div className={s.agent}>
                <i
                  style={{
                    maskImage:
                      "url(" +
                      publicAsset(`/portraits/agent-${role.agent}.webp`) +
                      ")",
                  }}
                />
              </div>
              <div className={s.track} />
              <div className={s.shield}>
                <i style={{ maskImage: "url(" + plate(2) + ")" }} />
                <span />
              </div>
              <div className={s.track} />
              <div className={s.sheet}>
                <strong>Rp</strong>
                <b />
                <b />
                <b />
                <span>
                  <Icon name={role.icon} size={18} />
                </span>
              </div>
              <strong>{t(name + " agent", "Agen " + name)}</strong>
              <strong>Vault</strong>
              <strong>{payroll}</strong>
            </div>
            <div className={s.receipt}>
              <span>
                <Icon name={role.icon} size={20} />
                {result}
              </span>
              <small>
                <Icon name="check" size={16} />
                {t("Logged in audit history", "Tercatat di riwayat audit")}
              </small>
            </div>
          </div>
          <span className={s.sr} role="status">
            {name} · {payroll} · {result} ·{" "}
            {t("Request logged", "Permintaan tercatat")}
          </span>
        </WorkspaceFrame>
      </div>
    </section>
  );
}
