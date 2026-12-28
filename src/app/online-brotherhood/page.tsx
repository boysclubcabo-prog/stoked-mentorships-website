import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PillarsSection from "@/components/PillarsSection";
import SessionFlow from "@/components/SessionFlow";
import ProgramCompare from "@/components/ProgramCompare";

export const metadata: Metadata = { title: "Online Brotherhood — Stoked Mentorships" };

const details = [
  {
    title: "Real Conversation",
    body: "Small group video sessions where boys can be honest about what they're going through, guided by a mentor who's actually listening.",
  },
  {
    title: "Shared Goals",
    body: "Boys set their own goals — big or small — and check in on each other's progress every week, not just their own.",
  },
  {
    title: "Everyday Accountability",
    body: "The habit of following through, practiced on ordinary things — a morning routine, a clean room, a commitment kept — with a group doing the same.",
  },
];

const format = [
  { label: "Format", value: "Weekly group video sessions" },
  { label: "Group size", value: "Small groups, 4–8 boys" },
  { label: "Ages", value: "Boys, 8–17" },
  { label: "Requires", value: "A computer or phone with video" },
];

const sessionSteps = [
  { title: "Opening Circle", body: "Connect with the group. Share victories, challenges and intentions for the week." },
  { title: "Regulate Together", body: "Movement, breathing or mindfulness to become more present and focused." },
  { title: "Accountability", body: "Review missions and habits. Encourage one another and recognize effort." },
  { title: "Brotherhood Challenge", body: "A physical, creative or collaborative challenge, done together." },
  { title: "Leadership", body: "Boys take turns leading activities, teaching skills and taking responsibility." },
  { title: "Closing Circle", body: "Reflect on the session and set a mission for the coming week." },
];

const realLife = [
  "Group movement challenges",
  "Journaling and reflection",
  "Weekly personal missions",
  "Creative challenges",
  "Sharing passions and personal projects",
  "Rotating leadership responsibilities",
];

export default function OnlineBrotherhood() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[64vh] min-h-[460px] w-full overflow-hidden">
          <Image
            src="/photos/online-brotherhood-call.webp"
            alt="Online Brotherhood video call"
            fill
            priority
            className="object-cover"
          />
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
              online brotherhood
            </h1>
            <p className="font-display italic text-xl sm:text-2xl text-cream/85 mt-4 max-w-xl">
              The brotherhood, wherever you are.
            </p>
          </div>
        </section>

        {/* Intro */}
        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className="tracked-label text-[11px] mb-4 text-blue">Group · Online</p>
          <p className="text-lg text-ink/70 leading-relaxed">
            Online Brotherhood isn&apos;t just a group video call. It&apos;s an intentional
            space where boys can connect with others, be seen, feel heard, challenge themselves
            and experience real belonging — wherever they&apos;re logging in from.
          </p>
        </section>

        {/* Details */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid gap-12 md:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="border-t border-line pt-6">
                <h3 className="font-display text-2xl mb-3">{d.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy / Pillars */}
        <PillarsSection />

        {/* Session flow */}
        <SessionFlow
          eyebrow="What happens during a session"
          heading={<>One hour. <span className="italic">Real connection.</span></>}
          intro="Every call follows the same rhythm — connection, regulation, accountability, challenge and leadership — with a group doing it together."
          steps={sessionSteps}
          accent="text-blue"
        />

        {/* What this looks like / beyond the call */}
        <section className="bg-ink/[0.03] border-y border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2">
            <div>
              <p className="tracked-label text-[11px] text-rust mb-5">What this looks like in real life</p>
              <ul className="grid gap-y-3 text-sm text-ink/70">
                {realLife.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-line pt-3">
                    <span className="text-blue font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="tracked-label text-[11px] text-rust mb-5">Beyond the weekly call</p>
              <p className="text-sm text-ink/70 leading-relaxed">
                Brotherhood isn&apos;t meant to live in a single hour a week. Personal missions,
                shared challenges and peer encouragement are built to carry into everyday life —
                with boys checking in on each other between sessions, not just during them.
              </p>
              <p className="text-sm text-ink/50 leading-relaxed mt-4">
                We&apos;re building digital tools to support this between calls. We&apos;ll share
                more as those become available.
              </p>
            </div>
          </div>
        </section>

        <ProgramCompare />

        {/* Format details */}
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

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 py-32 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-8">Ready for Online Brotherhood?</h2>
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
