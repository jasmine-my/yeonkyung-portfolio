import { Line, Section } from "@/components/section";
import {
  about,
  contact,
  education,
  experience,
  hero,
  projects,
} from "@/data/content";

const nav = ["about", "projects", "experience", "contact"];

const btn =
  "inline-flex h-11 items-center rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-background/80 backdrop-blur">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6"
        >
          <a href="#top" className="text-sm font-medium">
            YN
          </a>
          <ul className="flex gap-5 text-sm text-zinc-400">
            {nav.map((n) => (
              <li key={n}>
                <a href={`#${n}`} className="capitalize hover:text-white">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto w-full max-w-3xl flex-1 px-6">
        <section className="py-20 sm:py-28">
          <p className="mb-4 font-mono text-sm text-zinc-500">{hero.stack}</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-3 text-xl text-zinc-300 sm:text-2xl">{hero.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
            {hero.pitch}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={contact.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} bg-white text-black hover:bg-zinc-200`}
            >
              GitHub
            </a>
            <a
              href={contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} border border-white/20 hover:bg-white/10`}
            >
              LinkedIn
            </a>
          </div>
        </section>

        <Section id="about" title="About">
          <div className="space-y-4 leading-8 text-zinc-300">
            {about.paragraphs.map((p) =>
              p.startsWith("TODO:") ? null : <p key={p}>{p}</p>,
            )}
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.strengths.map((s) => (
              <li
                key={s.title}
                className="rounded-xl border border-white/10 bg-white/[.03] p-5"
              >
                <h3 className="font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{s.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid gap-5">
            {projects.map((p) => (
              <li
                key={p.title}
                className="rounded-xl border border-white/10 bg-white/[.03] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium">{p.title}</h3>
                  {p.status && (
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-zinc-400">
                      {p.status}
                    </span>
                  )}
                </div>
                <p className="mt-2 leading-7 text-zinc-400">{p.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-300 marker:text-zinc-600">
                  {p.details.map((d) => (
                    <li key={d}>
                      <Line text={d} />
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs text-zinc-400"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {p.links && p.links.length > 0 && (
                  <div className="mt-4 flex gap-4 text-sm">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-white"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((j) => (
              <li key={j.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-medium">
                    {j.role} · {j.company}
                  </h3>
                  <p className="font-mono text-sm text-zinc-500">{j.period}</p>
                </div>
                {j.note && <p className="mt-1 text-sm text-zinc-500">{j.note}</p>}
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-300 marker:text-zinc-600">
                  {j.highlights.map((h) => (
                    <li key={h}>
                      <Line text={h} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <h3 className="mb-4 mt-14 text-sm font-medium uppercase tracking-widest text-zinc-500">
            Education
          </h3>
          <ul className="space-y-3">
            {education.map((e) => (
              <li key={e.school} className="text-zinc-300">
                <span className="font-medium">{e.school}</span>
                <span className="text-zinc-500"> · {e.detail}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p className="mb-6 text-lg text-zinc-300">
            Open to frontend roles in Vancouver. Let&apos;s talk.
          </p>
          <ul className="space-y-2 text-zinc-300">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="underline underline-offset-4 hover:text-white"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white"
              >
                {contact.github.label}
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white"
              >
                {contact.linkedin.label}
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="mx-auto w-full max-w-3xl px-6 py-10 text-sm text-zinc-600">
        {hero.name}
      </footer>
    </>
  );
}
