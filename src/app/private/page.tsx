import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export const metadata: Metadata = {
  title: "Private Online Mentorship — Stoked Mentorships",
  description:
    "Personal online mentorship for young men. Develop discipline, confidence, responsibility and direction with a trusted mentor.",
};

const WA_HREF =
  "https://wa.me/526241226636?text=Hi%20Tate%2C%20I%27d%20love%20to%20learn%20more%20about%20Stoked%20online%20mentorship%20and%20a%20discovery%20session.";

const pillars = [
  {
    fire: "Discover",
    title: "Find the Stoke",
    body: "Explore what brings you alive: curiosity, passions, strengths and direction.",
    photo: "/private-mentorship/guitar.webp",
    color: "bg-blue",
    keepColor: true,
  },
  {
    fire: "Practice",
    title: "Tend the Flame",
    body: "Build the habits and discipline to show up consistently for what matters.",
    photo: "/private-mentorship/movement.webp",
    color: "bg-olive",
  },
  {
    fire: "Persevere",
    title: "Protect the Fire",
    body: "Develop resilience, focus and grounded responses to life's challenges.",
    photo: null,
    photoLabel: "Teen thoughtfully writing in a notebook",
    color: "bg-teal",
  },
  {
    fire: "Embody",
    title: "Be the Light",
    body: "Live authentically, take responsibility and lead through your actions.",
    photo: "/private-mentorship/project.webp",
    color: "bg-rust",
  },
  {
    fire: "Contribute",
    title: "Pass the Torch",
    body: "Use what you've learned to support, teach and inspire others.",
    photo: null,
    photoLabel: "Older teen helping a younger boy with a surfboard",
    color: "bg-gold",
  },
];

const fitList = [
  "He could benefit from accountability, structure and more intentional habits.",
  "He wants to build confidence, movement, creativity or a personal project.",
  "He needs space to explore interests beyond screens and school.",
  "Your family values character, independence and consistent long-term support.",
  "He is willing to participate and explore what mentorship could mean for him.",
];

const notFitList = [
  "You're seeking a quick fix or someone to force compliance.",
  "Your son has no interest in participating and would be pressured to attend.",
  "You're looking for clinical mental-health treatment, a tutor or specialized medical advice.",
  "You expect guaranteed outcomes rather than a collaborative developmental relationship.",
];

const steps = [
  { title: "Connect", body: "Check in honestly. What is going well, what is difficult, what matters today?" },
  { title: "Reflect and review", body: "Look back at commitments and what he learned from the past week." },
  { title: "Take meaningful action", body: "Move, create, plan, journal, practice a skill or work through a real-life challenge." },
  { title: "Set a challenge", body: "Agree on a realistic next step that he owns and can carry into his week." },
  { title: "Follow through", body: "Return to the goal, recognize progress and adjust together." },
];

const progressList = [
  { title: "Individual goals", body: "Set small, realistic commitments based on his interests and family priorities." },
  { title: "Consistent accountability", body: "Review commitments and challenges each session. Celebrate effort and honest reflection." },
  { title: "Observable progress", body: "Look for more initiative, consistent habits, participation and follow-through." },
  { title: "Parent check-ins", body: "Share meaningful updates and discuss how to support growth at home while honoring the student's trust and safety." },
];

const faqs = [
  {
    q: "Do we have to live in Mexico?",
    a: "No. Private online mentorship is designed for families across different locations. We will confirm time-zone compatibility and session availability during the discovery conversation.",
  },
  {
    q: "Do we have to be a homeschooling family?",
    a: "No. Stoked welcomes aligned families regardless of schooling style. The most important factor is that the student and family value mentorship and want to participate.",
  },
  {
    q: "Does this replace therapy?",
    a: "No. Stoked is nonclinical personal mentorship. It can complement professional support, but is not a substitute for mental-health treatment or other clinical services.",
  },
  {
    q: "Can I speak with you before deciding?",
    a: "Absolutely. The discovery session lets you and your son meet Tate, discuss your goals and decide together if mentorship is a good fit. There is no obligation to enroll.",
  },
  {
    q: "What if my son isn't motivated?",
    a: "We meet him where he is, explore his interests and help him choose achievable next steps. His willingness matters; the discovery session is an opportunity for him to decide whether he wants to engage.",
  },
];

export default function Private() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[80vh] min-h-[560px] w-full overflow-hidden">
          <Image
            src="/private-mentorship/coast.webp"
            alt="A young man sitting quietly on a coastal cliff, looking out at the ocean"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/10" />
          <div className="relative h-full mx-auto max-w-6xl px-6 flex flex-col justify-end pb-16">
            <p className="tracked-label text-[11px] text-gold mb-4">
              Private online mentorship for young men
            </p>
            <h1 className="font-display text-5xl sm:text-7xl text-cream max-w-3xl leading-[0.95]">
              Find your fire. <span className="italic">Own your life.</span>
            </h1>
            <p className="text-cream/85 max-w-xl mt-6 text-lg">
              Helping young men develop discipline, confidence, focus and direction through a
              consistent relationship with a trusted mentor.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="tracked-label text-[11px] bg-gold text-ink px-7 py-4 hover:bg-cream transition-colors"
              >
                Request a free discovery session
              </a>
              <a
                href="#sessions"
                className="tracked-label text-[11px] border border-cream text-cream px-7 py-4 hover:bg-cream hover:text-ink transition-colors"
              >
                See how it works
              </a>
            </div>
            <p className="text-cream/60 text-sm mt-4">
              One-on-one. Online. Built around his individuality.
            </p>
          </div>
          <span className="absolute bottom-4 right-6 text-[10px] text-cream/50">
            Illustrative image
          </span>
        </section>

        {/* Strip */}
        <div className="bg-gold text-ink">
          <div className="mx-auto max-w-6xl px-6 py-5 flex flex-wrap items-center justify-between gap-3">
            {["Real relationships", "Personal responsibility", "Meaningful challenges", "Authentic growth"].map(
              (item) => (
                <span key={item} className="tracked-label text-[11px]">
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* Why Stoked exists */}
        <section className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="tracked-label text-[11px] text-rust mb-3">Why Stoked exists</p>
            <h2 className="font-display text-4xl sm:text-5xl mb-6">
              Character is worth investing in.
            </h2>
            <div className="relative h-56 w-full">
              <Image
                src="/private-mentorship/focus.jpg"
                alt="Teens laughing together outdoors"
                fill
                className="object-cover grayscale"
              />
            </div>
            <p className="text-xs text-ink/40 mt-2">Illustrative photograph.</p>
          </div>
          <div>
            <p className="text-ink/70 leading-relaxed">
              Between school, screens and the expectations of the world, young men can lose sight
              of what genuinely matters to them.
            </p>
            <p className="text-ink/70 leading-relaxed mt-4">
              Sometimes, what a boy needs is another positive voice in his life — someone who
              listens, encourages him, challenges him and helps him follow through on the things
              he wants to become.
            </p>
            <p className="border-l-4 border-gold pl-5 mt-6 text-xl font-display italic">
              We&apos;re not here to tell boys who to become. We&apos;re here to help them
              discover who they are.
            </p>
          </div>
        </section>

        {/* Who it's for */}
        <section id="fit" className="bg-ink/[0.03] border-y border-line">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="tracked-label text-[11px] text-rust mb-3">Who it&apos;s for</p>
            <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mb-4">
              Meet him where he is.
            </h2>
            <p className="text-ink/60 max-w-xl">
              Designed for boys and teens approximately 11–17, whether they need more structure
              or simply want to explore their potential with an encouraging guide.
            </p>
            <div className="grid gap-px bg-line mt-10 sm:grid-cols-2">
              <div className="bg-cream p-8 border-t-4 border-blue">
                <h3 className="font-display text-2xl mb-4">Stoked may be a fit if…</h3>
                <ul className="space-y-3">
                  {fitList.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink/70 border-t border-line pt-3">
                      <span className="text-blue font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-cream p-8 border-t-4 border-stone-400">
                <h3 className="font-display text-2xl mb-4">It may not be a fit if…</h3>
                <ul className="space-y-3">
                  {notFitList.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink/70 border-t border-line pt-3">
                      <span className="text-ink/40 font-bold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy / Pillars */}
        <section id="method" className="bg-ink text-cream">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-10 md:grid-cols-2 md:items-end mb-12">
              <div>
                <p className="tracked-label text-[11px] text-gold mb-3">The Stoked philosophy</p>
                <h2 className="font-display text-4xl sm:text-5xl">
                  Regulate. <span className="italic">And elevate.</span>
                </h2>
              </div>
              <p className="text-cream/70">
                We use movement, creativity, reflection and real-world action to help young men
                develop self-awareness and take ownership of their lives. Five pillars guide the
                journey — from finding what lights him up to sharing what he learns with others.
              </p>
            </div>
            <div className="grid gap-px bg-cream/10 sm:grid-cols-5">
              {pillars.map((p) => (
                <div key={p.title} className={`${p.color} flex flex-col`}>
                  <div className="relative h-40 w-full">
                    {p.photo ? (
                      <Image
                        src={p.photo}
                        alt={p.photoLabel ?? p.title}
                        fill
                        className={`object-cover ${p.keepColor ? "" : "grayscale"}`}
                      />
                    ) : (
                      <PhotoPlaceholder label={p.photoLabel ?? p.title} className="absolute inset-0" />
                    )}
                  </div>
                  <div className="p-5 flex-1">
                    <p className="tracked-label text-[9px] text-ink/60 mb-2">{p.fire}</p>
                    <h3 className="font-display italic text-xl mb-2 text-ink">{p.title}</h3>
                    <p className="text-xs text-ink/70 leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-cream/40 mt-4">
              Illustrative photographs of mentorship values in everyday life.
            </p>
          </div>
        </section>

        {/* Sessions */}
        <section id="sessions" className="mx-auto max-w-6xl px-6 py-24">
          <p className="tracked-label text-[11px] text-rust mb-3">What happens in a session</p>
          <h2 className="font-display text-4xl sm:text-5xl max-w-xl mb-4">
            Less talking. <span className="italic">More becoming.</span>
          </h2>
          <p className="text-ink/60 max-w-xl">
            Every session is personal. We focus on what&apos;s happening in his real life and
            turn the conversation into practical action.
          </p>
          <div className="grid gap-12 md:grid-cols-2 mt-12">
            <div className="bg-blue text-cream">
              <div className="relative h-48 w-full">
                <PhotoPlaceholder
                  label="Teen connecting with a mentor over a laptop at his desk"
                  className="absolute inset-0"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl mb-3">Not just another video call.</h3>
                <p className="text-sm text-cream/85 leading-relaxed">
                  Working online means we can build habits where they actually happen — at home,
                  in his own environment.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-cream/85 list-disc list-inside">
                  <li>Design a sustainable morning routine.</li>
                  <li>Practice movement or mindful reflection.</li>
                  <li>Start a creative or entrepreneurial project.</li>
                  <li>Build a plan for more intentional screen time.</li>
                  <li>Practice facing challenges and following through.</li>
                </ul>
                <p className="text-[11px] text-cream/50 mt-5">
                  Illustrative photograph of an online mentorship session.
                </p>
              </div>
            </div>
            <ol className="space-y-0">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-line py-5 last:border-b">
                  <span className="font-display text-2xl text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-lg mb-1">{s.title}</h3>
                    <p className="text-sm text-ink/60 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Progress & parent involvement */}
        <section className="bg-ink/[0.03] border-y border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2 md:items-start">
            <div>
              <p className="tracked-label text-[11px] text-rust mb-3">
                Progress and parent involvement
              </p>
              <h2 className="font-display text-4xl sm:text-5xl mb-6">
                Growth you can recognize.
              </h2>
              <p className="text-ink/70 leading-relaxed">
                Development isn&apos;t a scorecard of perfection. Together we identify personal
                goals and look for evidence of growing self-awareness, effort and ownership.
              </p>
              <p className="text-ink/70 leading-relaxed mt-4">
                Parents are partners in the journey, with clear communication about goals,
                progress and appropriate boundaries.
              </p>
              <PhotoPlaceholder
                label="Teen taking initiative to prepare dinner alongside his mother"
                className="h-56 w-full mt-6"
              />
              <p className="text-xs text-ink/40 mt-2">
                Illustrative photograph of growing responsibility at home.
              </p>
            </div>
            <ul className="space-y-0">
              {progressList.map((item) => (
                <li key={item.title} className="border-t border-line py-5">
                  <h3 className="font-display text-xl mb-2">{item.title}</h3>
                  <p className="text-sm text-ink/60 leading-relaxed">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Membership */}
        <section id="membership" className="bg-ink text-cream">
          <div className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2 md:items-center">
            <div>
              <p className="tracked-label text-[11px] text-gold mb-3">
                Private online membership
              </p>
              <h2 className="font-display text-4xl sm:text-5xl mb-6">
                An investment in who he&apos;s becoming.
              </h2>
              <p className="text-cream/80 text-lg leading-relaxed">
                The value is more than four conversations. It&apos;s the continuity of a
                relationship, personalized guidance, accountability and practical tools he can
                carry beyond the session.
              </p>
              <p className="text-cream/60 text-sm mt-5">
                Our longer-term vision also includes online Brotherhood gatherings and in-person
                immersions. Ask about availability as those experiences develop.
              </p>
            </div>
            <div className="border border-cream/20 bg-cream/[0.04] p-9">
              <p className="tracked-label text-[11px] text-cream/60 mb-4">Private mentorship</p>
              <p className="font-display text-6xl text-gold">
                $400 <span className="font-body text-base text-cream align-middle">USD / month</span>
              </p>
              <ul className="mt-7 mb-8 space-y-0">
                {[
                  "Four private online mentorship sessions each month",
                  "Personalized goals and development plan",
                  "Weekly challenges and accountability",
                  "Movement, creativity and everyday life tools",
                  "Monthly parent progress update",
                  "A consistent mentor relationship",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm border-t border-cream/15 py-3">
                    <span className="text-gold font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center tracked-label text-[11px] bg-gold text-ink px-7 py-4 hover:bg-cream transition-colors"
              >
                Request my discovery session
              </a>
              <p className="text-center text-[11px] text-cream/50 mt-3">
                Complimentary introductory conversation. No obligation.
              </p>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section id="founder" className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="tracked-label text-[11px] text-rust mb-3">Your mentor</p>
            <h2 className="font-display text-4xl sm:text-5xl mb-6">Meet Tate Keller.</h2>
            <p className="text-ink/70 leading-relaxed">
              Founder of Stoked Mentorships, based in Baja California Sur, Mexico. Tate brings
              years of experience guiding young people through movement, music, creativity, ocean
              experiences and personal mentorship.
            </p>
            <p className="text-ink/70 leading-relaxed mt-4">
              His own life was shaped by mentorship. Now he is committed to passing the torch to
              the next generation — helping young men discover what they love and develop the
              character to pursue it.
            </p>
          </div>
          <div className="bg-ink/[0.03] border-t-4 border-gold p-9">
            <blockquote className="font-display italic text-2xl sm:text-3xl leading-snug">
              &ldquo;The fire was never only for us. A flame does not lose its strength by
              lighting another candle.&rdquo;
            </blockquote>
            <p className="font-semibold mt-6">Tate Keller</p>
            <p className="text-sm text-ink/50">Founder &amp; mentor · San José del Cabo, Mexico</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-[0.65fr_1fr]">
            <div>
              <p className="tracked-label text-[11px] text-rust mb-3">Common questions</p>
              <h2 className="font-display text-4xl sm:text-5xl">A few things to know.</h2>
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-line last:border-b">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-5 py-5 font-display text-lg">
                    {f.q}
                    <span className="text-blue text-2xl font-normal group-open:hidden">+</span>
                    <span className="text-blue text-2xl font-normal hidden group-open:inline">−</span>
                  </summary>
                  <p className="text-sm text-ink/60 leading-relaxed pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gold text-ink">
          <div className="mx-auto max-w-6xl px-6 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl max-w-xl">
                Every young man deserves someone who sees his potential.
              </h2>
              <p className="mt-3">Let&apos;s discover what that could look like for your son.</p>
            </div>
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="tracked-label text-[11px] bg-ink text-cream px-7 py-4 hover:bg-ink/80 transition-colors whitespace-nowrap"
            >
              Speak with Tate on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
