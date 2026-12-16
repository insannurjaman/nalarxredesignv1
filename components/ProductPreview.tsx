import type { ReactNode } from "react";
import { publicAsset } from "../lib/public-asset";
import { Icon } from "./Icon";
import { Phone } from "./stage/phone";
import { Window } from "./stage/window";
import s from "./ProductPreview.module.css";

type AppProps = {
  label: ReactNode;
  detail?: ReactNode;
  icon?: "mark" | "data" | "lock" | "file" | "branch";
};

export function WorkspaceBar({ label, detail, icon = "mark" }: AppProps) {
  return (
    <div className={s.appBar}>
      <span className={s.appName}>
        {icon === "mark" ? (
          <img
            src={publicAsset("/brand/mark.svg")}
            alt=""
            width={16}
            height={16}
          />
        ) : (
          <Icon name={icon} size={16} />
        )}
        <span>{label}</span>
      </span>
      {detail && <small className={s.appDetail}>{detail}</small>}
    </div>
  );
}

export function WorkspaceFrame({
  label,
  detail,
  children,
  className,
}: AppProps & {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Window
      className={[s.workspace, className].filter(Boolean).join(" ")}
      title={typeof label === "string" ? label : undefined}
      lights="grey"
      toolbar={detail && <small className={s.appDetail}>{detail}</small>}
    >
      {children}
    </Window>
  );
}

export function ProductPhone({
  title,
  channel,
  message,
  reply,
  source,
  note,
  dark,
  footer,
  width = 226,
}: {
  title: string;
  channel: string;
  message: string;
  reply: ReactNode;
  source?: ReactNode;
  note?: string;
  dark: boolean;
  footer?: ReactNode;
  width?: number;
}) {
  return (
    <Phone
      width={width}
      frame="silver"
      time="08:15"
      dark={dark}
      className={s.phone}
      data-channel={channel === "WhatsApp" ? "whatsapp" : undefined}
      wallpaper="var(--phone-thread)"
      role="group"
      aria-label={channel + " · " + title}
    >
      <div className={s.mobileApp}>
        <div className={s.chatHeader}>
          <span className={s.avatar}>
            <img
              src={publicAsset("/brand/mark.svg")}
              width={27}
              height={27}
              alt=""
            />
          </span>
          <div>
            <strong>{title}</strong>
            <span>{channel}</span>
          </div>
        </div>
        <div className={s.thread} key={title + message}>
          {note && <small className={s.notice}>{note}</small>}
          <p className={s.message}>{message}</p>
          <div className={s.reply}>
            <div>{reply}</div>
            {source && (
              <span className={s.source}>
                <Icon name="file" size={22} />
                {source}
              </span>
            )}
          </div>
          {footer}
        </div>
      </div>
    </Phone>
  );
}
