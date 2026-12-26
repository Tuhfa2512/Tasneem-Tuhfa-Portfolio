import Reveal from "./Reveal.jsx";

// Shared layout for every numbered section: a label column on the left
// (number + heading) and the content on the right, like a paper's margin.
export default function Section({ id, number, title, intro, children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-16 border-t border-line"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs tracking-[0.18em] text-accent">
            {number}
          </p>
          <h2
            id={headingId}
            className="mt-2 font-serif text-3xl font-medium leading-tight tracking-tight"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-3 text-sm text-muted">{intro}</p>
          ) : null}
        </header>
        <Reveal className="min-w-0">{children}</Reveal>
      </div>
    </section>
  );
}
