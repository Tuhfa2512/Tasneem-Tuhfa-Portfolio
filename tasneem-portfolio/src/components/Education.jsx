import { education, training } from "../data/content.js";
import Section from "./Section.jsx";

function SubHeading({ children }) {
  return (
    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
      {children}
    </h3>
  );
}

export default function Education() {
  return (
    <Section id="education" number="06" title="Education and Training">
      <SubHeading>Education</SubHeading>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {education.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div>
              <p className="font-serif text-xl font-medium">{item.title}</p>
              <p className="text-muted">{item.org}</p>
            </div>
            <p className="shrink-0 font-mono text-sm text-muted">
              {[item.period, item.detail].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <SubHeading>Training and courses</SubHeading>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {training.map((item) => (
            <li key={item.title} className="py-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <p className="font-serif text-xl font-medium">{item.title}</p>
                  {item.courses.length === 0 ? (
                    <p className="text-muted">{item.org}</p>
                  ) : null}
                </div>
                {item.period ? (
                  <p className="shrink-0 font-mono text-sm text-muted">
                    {item.period}
                  </p>
                ) : null}
              </div>

              {item.courses.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.courses.map((course) => (
                    <li key={course} className="tag">
                      {course}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
