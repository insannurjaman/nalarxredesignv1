import { useEffect, useRef, useState, type CSSProperties } from "react";
import { publicAsset } from "../lib/public-asset";
import { Icon } from "./Icon";
import s from "./ClosingCTA.module.css";

const decoration = {
  "--closing-mark": `url("${publicAsset("/brand/mark.svg")}")`,
  "--closing-workers": `url("${publicAsset("/portraits/workers.webp")}")`,
  "--closing-sales": `url("${publicAsset("/portraits/agent-0.webp")}")`,
  "--closing-operations": `url("${publicAsset("/portraits/agent-8.webp")}")`,
} as CSSProperties;

export default function ClosingCTA({
  id,
  betaUrl,
}: {
  id: boolean;
  betaUrl: string;
}) {
  const artwork = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const element = artwork.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={"wrap " + s.closing}
      id="closing"
      aria-labelledby="closing-title"
    >
      <div className={s.panel}>
        <div className={s.copy}>
          <h2 id="closing-title">
            {id ? "Satu tim." : "One team."}
            <em>{id ? "Satu alur kerja." : "One job to start."}</em>
          </h2>
          <p>
            {id
              ? "Ceritakan satu pekerjaan yang ingin Anda ringankan. Tim Nalar akan meninjau pendaftaran Anda."
              : "Tell us one job you’d like to make easier. The Nalar team will review your request."}
          </p>
          <div className={s.actions}>
            <a className={"primary " + s.primary} href={betaUrl}>
              {id ? "Daftar akses beta" : "Join the beta waitlist"}
              <Icon name="out" size={16} />
            </a>
            <a className={s.contact} href="mailto:hello@nalarx.com">
              {id ? "Bicara dengan Nalar" : "Talk to Nalar"}
            </a>
          </div>
        </div>
        <div
          ref={artwork}
          className={s.artwork}
          style={decoration}
          data-entered={entered || undefined}
          aria-hidden="true"
        >
          <div className={s.rim} />
          <div className={s.disc} />
          <div className={s.mark} />
          <div className={s.sales} />
          <div className={s.operations} />
          <div className={s.workers} />
          <div className={s.sweep} />
        </div>
      </div>
    </section>
  );
}
