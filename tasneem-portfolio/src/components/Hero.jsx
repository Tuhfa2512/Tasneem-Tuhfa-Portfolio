import { site } from "../data/content.js";
import Avatar from "./Avatar.jsx";
import { DownloadIcon } from "./Icons.jsx";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-24 md:flex-row-reverse md:items-start md:justify-between">
        <Avatar />

        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {site.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl"
          >
            {site.name}
          </h1>

          <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-lg text-accent sm:text-xl">
            {site.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-line">
                    /
                  </span>
                ) : null}
                {role}
              </span>
            ))}
          </p>

          <p className="mt-4 max-w-xl text-muted">{site.availability}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href={site.resumeUrl}
              download={site.resumeDownloadName}
              className="btn"
            >
              <DownloadIcon />
              Download Resume
            </a>
            <a href="#contact" className="btn">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
