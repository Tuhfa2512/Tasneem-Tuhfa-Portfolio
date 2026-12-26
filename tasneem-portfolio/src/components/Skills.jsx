import { skills } from "../data/content.js";
import Section from "./Section.jsx";

export default function Skills() {
  return (
    <Section id="skills" number="05" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid gap-3 py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-medium">{group.category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
