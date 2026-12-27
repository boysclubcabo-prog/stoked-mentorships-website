import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export type ProgramContent = {
  eyebrow: string;
  title: string;
  tagline: string;
  intro: string;
  details: { title: string; body: string; photo?: string; photoPosition?: string }[];
  format: { label: string; value: string }[];
  heroPhoto?: string;
  accent?: "gold" | "blue" | "olive" | "teal" | "rust";
  gallery?: string[];
};

export default function ProgramPage({ content }: { content: ProgramContent }) {
  const { eyebrow, title, tagline, intro, details, format, heroPhoto, accent, gallery } = content;
  const accentClasses: Record<NonNullable<ProgramContent["accent"]>, string> = {
    gold: "text-gold",
    blue: "text-blue",
    olive: "text-olive",
    teal: "text-teal",
    rust: "text-rust",
  };
  const accentText = accentClasses[accent ?? "gold"];

  return (
    <>
      <Nav />
      <main>
        <section className="relative h-[64vh] min-h-[460px] w-full overflow-hidden">
          {heroPhoto ? (
            <Image src={heroPhoto} alt={title} fill priority className="object-cover" />
          ) : (
            <PhotoPlaceholder
              label={`${title.toUpperCase()} HERO PHOTO`}
              className="absolute inset-0"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="relative h-full mx-auto max-w-6xl px-6 flex flex-col justify-end pb-16">
            <Image
              src="/logo/cropped/stoked-m-yellow.png"
              alt="Stoked"
              width={910}
              height={290}
              className="w-40 sm:w-52 h-auto mb-2"
            />
            <h1 className="font-display italic text-3xl sm:text-4xl text-cream max-w-2xl">
              {title.toLowerCase()}
            </h1>
            <p className="font-display italic text-xl sm:text-2xl text-cream/85 mt-4 max-w-xl">
              {tagline}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className={`tracked-label text-[11px] mb-4 ${accentText}`}>{eyebrow}</p>
          <p className="text-lg text-ink/70 leading-relaxed">{intro}</p>
        </section>

        {gallery && gallery.length > 0 && (
          <section className="mx-auto max-w-6xl px-6 pb-24">
            <div className="grid gap-px bg-line sm:grid-cols-3">
              {gallery.map((src) => (
                <div key={src} className="relative h-72 w-full bg-cream">
                  <Image src={src} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid gap-12 md:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="border-t border-line pt-6">
                {d.photo && (
                  <div className="relative h-64 w-full mb-6">
                    <Image
                      src={d.photo}
                      alt={d.title}
                      fill
                      className="object-cover"
                      style={d.photoPosition ? { objectPosition: d.photoPosition } : undefined}
                    />
                  </div>
                )}
                <h3 className="font-display text-2xl mb-3">{d.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-4xl px-6 py-24">
            <p className="tracked-label text-[11px] text-gold mb-8">The Details</p>
            <div className="grid gap-6 sm:grid-cols-2">
              {format.map((f) => (
                <div key={f.label} className="flex justify-between border-b border-cream/15 pb-4">
                  <span className="tracked-label text-[11px] text-cream/50">{f.label}</span>
                  <span className="text-sm text-right">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-32 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-8">
            Ready for {title}?
          </h2>
          <Link
            href="/sign-up"
            className="tracked-label text-[11px] border border-ink px-8 py-4 hover:bg-ink hover:text-cream transition-colors inline-block"
          >
            Sign Up
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
