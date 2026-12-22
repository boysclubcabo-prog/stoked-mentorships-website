import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

const programs = [
  {
    href: "/brotherhood",
    title: "Brotherhood",
    tag: "In Person · San José del Cabo",
    copy: "Boys Club helps young men grow strong, focused, and capable. Through movement, creativity, and real conversations, we guide boys to find their passions, build character, and take ownership of their lives.",
  },
  {
    href: "/online-brotherhood",
    title: "Online Brotherhood",
    tag: "Group · Online",
    copy: "The brotherhood, wherever you are. Weekly group mentorship sessions built on the same pillars — discipline, focus, and real connection.",
  },
  {
    href: "/private",
    title: "Private",
    tag: "1-on-1 · Online",
    copy: "Personalized mentorship designed to help young men feel more grounded, confident, and connected to themselves — one on one.",
  },
];

const pillars = [
  {
    title: "Discipline",
    note: "Mastery over self.",
    body: "We show boys the importance of choosing action over comfort, and staying steady when things get hard. A disciplined boy learns: I am not my impulses — I choose my path.",
    color: "bg-blue",
  },
  {
    title: "Focus",
    note: "Directing the mind.",
    body: "Where attention goes, energy flows. We show boys how powerful it is to choose where their mind rests. A focused boy learns: my mind is a tool, not something that controls me.",
    color: "bg-olive",
    photo: "/photos/meditation-boy.jpg",
  },
  {
    title: "Responsibility",
    note: "Ownership of reality.",
    body: "We show boys that their actions, words, and thoughts all carry weight. A responsible boy learns: I create my life through what I choose, every day.",
    color: "bg-teal",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
          <Image
            src="/photos/hero-circle.jpg"
            alt="Boys in a mentorship circle during a Brotherhood session"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
          <div className="relative h-full mx-auto max-w-6xl px-6 flex flex-col justify-end pb-20">
            <Image
              src="/logo/STOKED LOGOS/stoked m yellow.png"
              alt="Stoked Mentorships"
              width={520}
              height={200}
              priority
              className="w-56 sm:w-72 h-auto mb-6"
            />
            <p className="font-display italic text-xl sm:text-2xl text-cream max-w-xl mb-10">
              Let&apos;s find what already burns inside.
            </p>
            <Link
              href="/sign-up"
              className="w-fit tracked-label text-[11px] bg-cream text-ink px-7 py-4 hover:bg-gold transition-colors"
            >
              Connect
            </Link>
          </div>
        </section>

        {/* Mission */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-6 py-28 text-center">
            <p className="font-display italic text-2xl sm:text-3xl leading-relaxed mb-8">
              Being stoked isn&apos;t only about feeling excited. It&apos;s about
              connecting to the inner compass pulling you toward your most
              authentic self.
            </p>
            <p className="text-ink/60 max-w-xl mx-auto text-sm leading-relaxed">
              Our mission is to fan that spark into a fire — helping boys feel
              motivated, empowered, and inspired to chase their dreams and step
              boldly into who they&apos;re meant to be.
            </p>
          </div>
        </section>

        {/* Programs */}
        <section className="mx-auto max-w-6xl px-6 py-28">
          <p className="tracked-label text-[11px] text-rust mb-3">The Programs</p>
          <h2 className="font-display text-4xl sm:text-5xl mb-16">
            Three ways in.
          </h2>
          <div className="grid gap-px bg-line md:grid-cols-3">
            {programs.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex flex-col bg-cream hover:bg-ink/[0.02] transition-colors"
              >
                <PhotoPlaceholder
                  label={`${p.title.toUpperCase()} PHOTO`}
                  className="h-64 w-full border-0 border-b border-line"
                />
                <div className="p-8 flex-1 flex flex-col">
                  <p className="tracked-label text-[10px] text-ink/50 mb-3">{p.tag}</p>
                  <h3 className="font-display text-2xl mb-3">{p.title}</h3>
                  <p className="text-sm text-ink/60 flex-1 leading-relaxed">{p.copy}</p>
                  <span className="tracked-label text-[11px] mt-8 group-hover:text-rust transition-colors">
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pillars */}
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-6xl px-6 py-28">
            <p className="tracked-label text-[11px] text-gold mb-3">Methodology</p>
            <h2 className="font-display text-4xl sm:text-5xl mb-16 max-w-2xl">
              Movement + creativity + mentorship + adventure.
            </h2>
            <div className="grid gap-px bg-cream/10 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className={`${pillar.color} flex flex-col`}>
                  {pillar.photo ? (
                    <div className="relative h-56 w-full">
                      <Image
                        src={pillar.photo}
                        alt={pillar.title}
                        fill
                        className="object-cover grayscale"
                      />
                    </div>
                  ) : (
                    <div className="h-56" />
                  )}
                  <div className="p-8 flex-1">
                    <h3 className="font-display italic text-3xl mb-2 text-cream">
                      {pillar.title}
                    </h3>
                    <p className="tracked-label text-[10px] text-cream/70 mb-4">
                      {pillar.note}
                    </p>
                    <p className="text-sm text-cream/80 leading-relaxed">{pillar.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 py-32 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-6">
            Ready to connect?
          </h2>
          <p className="text-ink/60 max-w-lg mx-auto mb-10 text-sm">
            Whether it&apos;s in person, online, or one on one — there&apos;s a
            place for your son in the brotherhood.
          </p>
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
