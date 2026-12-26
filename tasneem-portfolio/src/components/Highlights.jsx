import { highlights } from "../data/content.js";
import Section from "./Section.jsx";

export default function Highlights() {
  return (
    <Section
      id="highlights"
      number="02"
      title="Highlights"
      intro="Three results, each shown with the study it comes from."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {highlights.map((item) => (
          <li
            key={item.value}
            className="flex flex-col rounded-xl border border-line bg-surface p-6"
          >
            <p className="font-serif text-4xl font-medium leading-none tracking-tight text-accent">
              {item.value}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
              {item.unit}
            </p>
            <h3 className="mt-5 font-medium leading-snug">{item.label}</h3>
            <p className="mt-2 text-sm text-muted">{item.context}</p>
            <p className="mt-auto pt-5 text-xs text-muted">
              <span className="font-mono uppercase tracking-[0.12em]">
                Context:
              </span>{" "}
              {item.source}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
