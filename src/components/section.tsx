export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-white/10 py-16 sm:py-20">
      <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-zinc-500">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Renders text; "TODO:" items are visibly highlighted so they are not missed. */
export function Line({ text }: { text: string }) {
  if (text.startsWith("TODO:")) {
    return (
      <span className="rounded bg-amber-400/10 px-1.5 py-0.5 text-amber-300">
        {text}
      </span>
    );
  }
  return <>{text}</>;
}
