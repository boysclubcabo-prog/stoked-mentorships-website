import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import PillarsSection from "@/components/PillarsSection";

const programs = [
  {
    href: "/brotherhood",
    title: "Brotherhood",
    tag: "In Person · San José del Cabo",
    copy: "Boys Club helps young men grow strong, focused, and capable. Through movement, creativity, and real conversations, we guide boys to find their passions, build character, and take ownership of their lives.",
    photo: "/photos/huddle-brotherhood.webp",
  },
  {
    href: "/online-brotherhood",
    title: "Online Brotherhood",
    tag: "Group · Online",
    copy: "The brotherhood, wherever you are. Weekly group mentorship sessions built on the same pillars — discipline, focus, and real connection.",
    photo: "/photos/online-brotherhood-call.webp",
  },
  {
    href: "/private",
    title: "Private",
    tag: "1-on-1 · Online",
    copy: "Personalized mentorship designed to help young men feel more grounded, confident, and connected to themselves — one on one.",
    photo: "/photos/private-1on1-call.webp",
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
              src="/logo/cropped/stoked-m-yellow.png"
              alt="Stoked Mentorships"
              width={910}
              height={290}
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
                {p.photo ? (
                  <div className="relative h-64 w-full border-b border-line">
                    <Image
                      src={p.photo}
                      alt={p.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <PhotoPlaceholder
                    label={`${p.title.toUpperCase()} PHOTO`}
                    className="h-64 w-full border-0 border-b border-line"
                  />
                )}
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
        <PillarsSection />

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
