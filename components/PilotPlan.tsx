import { useState, type ReactNode } from "react";
import type { BusinessCase } from "../lib/business-cases";
import { Icon } from "./Icon";
import { WorkspaceBar } from "./ProductPreview";
import s from "./PilotPlan.module.css";

export default function PilotPlan({
  id,
  example,
  children,
}: {
  id: boolean;
  example: BusinessCase;
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const lang = id ? 1 : 0;
  const steps = [
    {
      title: id ? "Pilih alur kerja" : "Pick a workflow",
      label: id ? "Metrik yang disepakati" : "Metric to agree on",
      value: example.measure[lang],
      detail: id
        ? "Catat hasil saat ini sebelum pilot dimulai."
        : "Capture a baseline before starting the pilot.",
      icon: "branch",
    },
    {
      title: id ? "Hubungkan sistem" : "Connect systems",
      label: id ? "Data yang disiapkan" : "Data to prepare",
      value: example.inputs[lang],
      detail: id
        ? "Sepakati siapa yang boleh melihat data dan siapa yang meninjau draf."
        : "Agree on who can access the data and who reviews the drafts.",
      icon: "data",
    },
    {
      title: id ? "Uji bersama tim" : "Test with your team",
      label: id ? "Yang ditinjau" : "What to review",
      value: id
        ? "Draf agen dan hasil pilot"
        : "Agent drafts and pilot results",
      detail: example.trial[lang],
      icon: "check",
    },
  ] as const;
  const step = steps[active];

  return (
    <section id="pilot" className={s.pilot} aria-labelledby="pilot-title">
      <header className={s.heading}>
        <h2 id="pilot-title">
          {id ? "Mulai dari" : "Start with"}{" "}
          <em>{id ? "satu divisi." : "one team."}</em>
        </h2>
        <p>
          {id
            ? "Nalar biasanya merencanakan 4–8 minggu untuk menyiapkan divisi pertama."
            : "Nalar typically plans four to eight weeks to set up the first department."}
        </p>
      </header>

      <div className={s.plan}>
        <ol
          className={s.steps}
          aria-label={id ? "Tahapan pilot" : "Pilot steps"}
        >
          {steps.map((item, index) => (
            <li key={item.icon} data-reached={active >= index}>
              <button
                type="button"
                aria-pressed={active === index}
                aria-controls="pilot-detail"
                onClick={() => setActive(index)}
              >
                <span className={s.marker}>
                  <Icon name={item.icon} size={16} />
                </span>
                {item.title}
                <Icon name="arrow" size={16} />
              </button>
            </li>
          ))}
        </ol>

        <div id="pilot-detail" className={s.detail} aria-live="polite">
          <div className={s.detailHead}>
            <WorkspaceBar
              label={
                id ? "Workspace · Contoh pilot" : "Workspace · Sample pilot"
              }
              detail={example.department[lang]}
            />
          </div>
          <div className={s.detailBody} key={step.icon + example.id}>
            <span>{step.label}</span>
            <h3>{step.value}</h3>
            <p>{step.detail}</p>
          </div>
          <div className={s.detailActions}>
            <a href="#use-cases" className="textlink">
              {id ? "Ganti skenario" : "Change use case"}{" "}
              <Icon name="arrow" size={15} />
            </a>
            {active < steps.length - 1 && (
              <button
                type="button"
                className={s.nextStep}
                onClick={() => setActive(active + 1)}
              >
                {id ? "Tahap berikutnya" : "Next stage"}{" "}
                <Icon name="arrow" size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
      <div className={s.actions}>
        {children}
        <small>
          {id
            ? "Bicarakan alur kerja pertama dengan tim Nalar."
            : "Discuss your first workflow with the Nalar team."}
        </small>
      </div>
    </section>
  );
}
