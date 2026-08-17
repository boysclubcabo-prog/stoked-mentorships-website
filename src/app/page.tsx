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
  { title: "Discipline", note: "Mastery over self." },
  { title: "Focus", note: "Directing the mind." },
  { title: "Connection", note: "Real conversations, real brotherhood." },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
          <PhotoPlaceholder
            label="HERO PHOTO — group of boys, golden hour, beach or trail"
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="relative h-full mx-auto max-w-6xl px-6 flex flex-col justify-end pb-16">
            <Image
              src="/logo/STOKED LOGOS/stoked m yellow.png"
              alt="Stoked Mentorships"
              width={520}
              height={200}
              priority
              className="w-64 sm:w-80 h-auto mb-6"
            />
            <p className="font-accent text-3xl sm:text-4xl text-cream max-w-xl mb-8">
              let&apos;s find what already burns inside.
            </p>
            <Link
              href="/sign-up"
              className="w-fit tracked-label text-xs bg-gold text-ink px-7 py-4 rounded-full hover:bg-cream transition-colors"
            >
              Connect
            </Link>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-blue text-cream">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <p className="font-display text-3xl sm:text-4xl leading-tight mb-6">
              Being stoked isn&apos;t only about feeling excited. It&apos;s about
              connecting to the inner compass pulling you toward your most
              authentic self.
            </p>
            <p className="text-cream/80 max-w-xl mx-auto">
              Our mission is to fan that spark into a fire — helping boys feel
              motivated, empowered, and inspired to chase their dreams and step
              boldly into who they&apos;re meant to be.
            </p>
          </div>
        </section>

        {/* Programs */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <p className="tracked-label text-xs text-rust mb-3">The Programs</p>
          <h2 className="font-display text-4xl sm:text-5xl mb-12">
            Three ways in.
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {programs.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex flex-col rounded-2xl overflow-hidden border border-ink/10 hover:border-rust/40 transition-colors"
              >
                <PhotoPlaceholder
                  label={`${p.title.toUpperCase()} PHOTO`}
                  className="h-56 w-full"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <p className="tracked-label text-[10px] text-rust mb-2">{p.tag}</p>
                  <h3 className="font-display text-2xl mb-3">{p.title}</h3>
                  <p className="text-sm text-ink/70 flex-1">{p.copy}</p>
                  <span className="tracked-label text-xs mt-6 group-hover:text-rust transition-colors">
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pillars */}
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="tracked-label text-xs text-gold mb-3">Methodology</p>
            <h2 className="font-display text-4xl sm:text-5xl mb-14 max-w-2xl">
              Movement + creativity + mentorship + adventure.
            </h2>
            <div className="grid gap-10 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="border-t border-cream/20 pt-6">
                  <h3 className="font-display text-2xl mb-2">{pillar.title}</h3>
                  <p className="text-cream/70 text-sm">{pillar.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-6">
            Ready to connect?
          </h2>
          <p className="text-ink/70 max-w-lg mx-auto mb-10">
            Whether it&apos;s in person, online, or one on one — there&apos;s a
            place for your son in the brotherhood.
          </p>
          <Link
            href="/sign-up"
            className="tracked-label text-xs bg-rust text-cream px-8 py-4 rounded-full hover:bg-ink transition-colors"
          >
            Sign Up
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
