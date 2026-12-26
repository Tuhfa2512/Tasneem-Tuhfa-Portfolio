import { leadership } from "../data/content.js";
import Section from "./Section.jsx";

export default function Leadership() {
  return (
    <Section id="leadership" number="07" title="Leadership and Volunteering">
      <ul className="space-y-10">
        {leadership.map((item) => (
          <li key={item.role + item.org}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-serif text-xl font-medium">
                {item.role}
                <span className="font-sans text-base font-normal text-muted">
                  {" "}
                  · {item.org}
                </span>
              </h3>
              <p className="shrink-0 font-mono text-sm text-muted">
                {item.period}
              </p>
            </div>
            <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
