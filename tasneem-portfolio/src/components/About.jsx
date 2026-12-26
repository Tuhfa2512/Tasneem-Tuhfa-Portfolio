import { about } from "../data/content.js";
import Section from "./Section.jsx";

export default function About() {
  return (
    <Section id="about" number="01" title="About">
      <div className="space-y-5">
        {about.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === 0
                ? "font-serif text-2xl leading-snug sm:text-3xl"
                : "max-w-2xl text-lg text-muted"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-line pt-8 sm:grid-cols-2">
        {about.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {fact.label}
            </dt>
            <dd className="mt-1">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
