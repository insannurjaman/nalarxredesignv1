import { publicAsset } from "../lib/public-asset";
import { useState } from "react";
import { AgentStory } from "./AgentStory";
import { agents } from "./agents";
import { agentInks } from "../lib/agentColors.mjs";
import type { CSSProperties } from "react";
const palette = (i: number) =>
  ({
    "--light-ink": agentInks[i][0],
    "--dark-ink": agentInks[i][1],
  }) as CSSProperties;
import ParticleArt from "./ParticleArt";
import { Icon } from "./Icon";
import s from "./Workers.module.css";

type Props = {
  id: boolean;
  dark: boolean;
  reduced: boolean;
  launch: (i: number) => void;
};
const mask = (i: number, small = false) => ({
  maskImage: `url(${publicAsset(`/portraits/agent-${i}${small ? "-small" : ""}.webp`)})`,
});
export default function Workers({ id, dark, reduced, launch }: Props) {
  const [index, pick] = useState(0);
  const agent = agents[index],
    l = id ? 1 : 0;
  return (
    <section className={"section wrap " + s.workers} id="meet-agents">
      <div className={s.head}>
        <h2>
          {id ? "Kenali" : "Meet your"} <em>Workers.</em>
        </h2>
        <p>
          {id
            ? "Pilih salah satu dari 12 agen AI untuk melihat cara kerjanya."
            : "Choose one of 12 AI agents to see how it works."}
        </p>
      </div>
      <div
        className={s.roster}
        role="group"
        aria-label={id ? "Pilih agen" : "Choose an agent"}
      >
        {agents.map(({ name }, i) => (
          <button
            key={name[0]}
            style={palette(i)}
            aria-pressed={i === index}
            aria-controls="worker-example"
            onClick={() => {
              pick(i);
              const panel = document.getElementById("worker-example");
              if (
                panel &&
                panel.getBoundingClientRect().top > window.innerHeight * 0.32
              )
                panel.scrollIntoView({
                  block: "start",
                  behavior: reduced ? "instant" : "smooth",
                });
            }}
          >
            <i aria-hidden style={mask(i, true)} />
            {name[l]}
          </button>
        ))}
      </div>
      <div id="worker-example" className={s.example} style={palette(index)}>
        <div className={s.portrait}>
          <ParticleArt
            index={index + 3}
            dark={dark}
            reduced={reduced}
            mask={mask(index).maskImage}
          />
        </div>
        <div className={s.content} aria-live="polite" aria-atomic="true">
          <div className={s.name}>
            <span>
              {id ? "Agen " + agent.name[l] : agent.name[l] + " agent"}
            </span>
            <small>{id ? "Data contoh" : "Sample data"}</small>
          </div>
          <AgentStory key={index + "-" + l} index={index} id={id} />
          <button className="textlink" onClick={() => launch(index + 1)}>
            {id ? "Minta demo" : "Request a demo"}
            <Icon name="out" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
