import { research, researchNote } from "../data/content.js";
import Section from "./Section.jsx";

export default function Research() {
  return (
    <Section id="research" number="03" title="Research" intro={researchNote}>
      <ol className="space-y-12">
        {research.map((entry) => (
          <li key={entry.title}>
            <article>
              <p className="inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
                {entry.status}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium leading-snug">
                {entry.title}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {[entry.area, entry.org].filter(Boolean).join(" · ")}
              </p>

              <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <ul aria-label="Methods and tools" className="mt-5 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
