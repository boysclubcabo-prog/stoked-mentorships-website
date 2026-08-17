import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export type ProgramContent = {
  eyebrow: string;
  title: string;
  tagline: string;
  intro: string;
  details: { title: string; body: string }[];
  format: { label: string; value: string }[];
};

export default function ProgramPage({ content }: { content: ProgramContent }) {
  const { eyebrow, title, tagline, intro, details, format } = content;

  return (
    <>
      <Nav />
      <main>
        <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
          <PhotoPlaceholder
            label={`${title.toUpperCase()} HERO PHOTO`}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
          <div className="relative h-full mx-auto max-w-6xl px-6 flex flex-col justify-end pb-14">
            <p className="tracked-label text-xs text-gold mb-4">{eyebrow}</p>
            <h1 className="font-display text-5xl sm:text-6xl text-cream max-w-2xl">
              {title}
            </h1>
            <p className="font-accent text-2xl sm:text-3xl text-cream/90 mt-4 max-w-xl">
              {tagline}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-20">
          <p className="text-lg text-ink/80 leading-relaxed">{intro}</p>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid gap-10 md:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="border-t border-ink/15 pt-6">
                <h3 className="font-display text-2xl mb-3">{d.title}</h3>
                <p className="text-sm text-ink/70">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-4xl px-6 py-20">
            <p className="tracked-label text-xs text-gold mb-6">The Details</p>
            <div className="grid gap-6 sm:grid-cols-2">
              {format.map((f) => (
                <div key={f.label} className="flex justify-between border-b border-cream/15 pb-3">
                  <span className="tracked-label text-xs text-cream/60">{f.label}</span>
                  <span className="text-sm text-right">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-6">
            Ready for {title}?
          </h2>
          <Link
            href="/sign-up"
            className="tracked-label text-xs bg-rust text-cream px-8 py-4 rounded-full hover:bg-ink transition-colors inline-block"
          >
            Sign Up
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
