type Step = { title: string; body: string };

export default function SessionFlow({
  eyebrow,
  heading,
  intro,
  steps,
  accent = "text-rust",
}: {
  eyebrow: string;
  heading: React.ReactNode;
  intro: string;
  steps: Step[];
  accent?: string;
}) {
  return (
    <section id="sessions" className="mx-auto max-w-6xl px-6 py-24">
      <p className={`tracked-label text-[11px] mb-3 ${accent}`}>{eyebrow}</p>
      <h2 className="font-display text-4xl sm:text-5xl max-w-xl mb-4">{heading}</h2>
      <p className="text-ink/60 max-w-xl">{intro}</p>
      <ol className="grid gap-px bg-line mt-12 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-cream p-7">
            <span className={`font-display text-2xl ${accent}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-lg mt-2 mb-2">{s.title}</h3>
            <p className="text-sm text-ink/60 leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
      <p className="text-[11px] text-ink/40 mt-6">
        An adaptable rhythm, not a fixed script — it flexes around the group and the day.
      </p>
    </section>
  );
}
