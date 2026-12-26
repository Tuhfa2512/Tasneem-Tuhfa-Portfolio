import { projects } from "../data/content.js";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons.jsx";
import Section from "./Section.jsx";

// A project with an `image` in content.js becomes a wide featured card with
// the screenshot on top. A project without one is a normal card, no image area.
export default function Projects() {
  return (
    <Section
      id="projects"
      number="04"
      title="Projects"
      intro="Limitations are stated alongside results."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const featured = Boolean(project.image);

          return (
            <li
              key={project.title}
              className={`flex ${featured ? "md:col-span-2" : ""}`}
            >
              <article className="flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
                {featured ? (
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    className="h-auto w-full border-b border-line"
                  />
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-medium leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.subtitle}</p>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.95rem] marker:text-accent">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {project.limitation ? (
                    <p className="mt-4 border-l-2 border-accent pl-3 text-sm text-muted">
                      <strong className="font-medium text-ink">
                        Limitations:
                      </strong>{" "}
                      {project.limitation}
                    </p>
                  ) : null}

                  <ul
                    aria-label="Technologies"
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-auto pt-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
                    >
                      <GitHubIcon />
                      View code on GitHub
                      <span className="sr-only">
                        {" "}
                        for {project.title} (opens in a new tab)
                      </span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
