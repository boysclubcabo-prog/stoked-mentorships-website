import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PillarsSection from "@/components/PillarsSection";
import SessionFlow from "@/components/SessionFlow";
import ProgramCompare from "@/components/ProgramCompare";

export const metadata: Metadata = { title: "Brotherhood — Stoked Mentorships" };

const details = [
  {
    title: "Discipline",
    body: "Mastery over self. We show boys the importance of choosing action over comfort, and staying steady when things get hard.",
    photo: "/photos/pads-23.jpg",
    photoPosition: "center 22%",
  },
  {
    title: "Focus",
    body: "Directing the mind. Where attention goes, energy flows — we show boys how to stay present and choose where their mind rests.",
    photo: "/photos/meditation-boy.jpg",
    photoPosition: "center 20%",
  },
  {
    title: "Adventure",
    body: "Surfing, hiking, boxing, art, and workshops led by real mentors — building confidence through real experiences, not lectures.",
    photo: "/photos/hiking.jpg",
    photoPosition: "center 55%",
  },
];

const format = [
  { label: "Location", value: "San José del Cabo, Baja California Sur" },
  { label: "Format", value: "In-person, weekly sessions" },
  { label: "Ages", value: "Boys, 8–17" },
  { label: "Includes", value: "MasterMentor workshops, retreats, group activities" },
];

const sessionSteps = [
  { title: "Arrival & Connection", body: "Boys reconnect with one another and settle into a sense of presence and belonging." },
  { title: "Opening Circle", body: "Share intentions, check in, and set a collective purpose for the day." },
  { title: "Regulate", body: "Movement, breathwork or grounding practices to build awareness and presence." },
  { title: "Challenge & Elevate", body: "Physical, creative or outdoor experiences that build focus, courage and perseverance." },
  { title: "Brotherhood & Leadership", body: "Teamwork, responsibility, healthy competition and mutual support." },
  { title: "Closing Circle", body: "Reflect, recognize victories, and carry the lessons into the week ahead." },
];

const experiences = [
  "Boxing and martial arts",
  "Strength and functional movement",
  "Yoga and mindfulness",
  "Team challenges and games",
  "Surfing and ocean experiences",
  "Hiking and outdoor exploration",
  "Music and creative expression",
  "Journaling and reflection circles",
];

const cultivates = [
  "Belonging without needing to pretend to be someone else.",
  "Strength without aggression.",
  "Confidence without arrogance.",
  "Discipline without shame.",
  "Leadership through responsibility.",
  "Courage through meaningful challenges.",
];

export default function Brotherhood() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[64vh] min-h-[460px] w-full overflow-hidden">
          <Image src="/photos/hero-circle.jpg" alt="Brotherhood" fill priority className="object-cover" />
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
              brotherhood
            </h1>
            <p className="font-display italic text-xl sm:text-2xl text-cream/85 mt-4 max-w-xl">
              Movement, adventure, and human connection as tools for growth.
            </p>
          </div>
        </section>

        {/* Intro */}
        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className="tracked-label text-[11px] mb-4 text-gold">In Person · Boys Club</p>
          <p className="text-lg text-ink/70 leading-relaxed">
            Brotherhood isn&apos;t a sports club or a fitness class. It&apos;s a real-world
            environment, away from everyday distractions, where boys move, explore, create,
            challenge themselves and build genuine relationships.
          </p>
          <p className="text-ink/70 leading-relaxed mt-4">
            The activities — surfing, boxing, hiking, creative work — are the tools. The
            relationships they build along the way are the foundation. The character they
            develop is the point.
          </p>
        </section>

        {/* In-Person / Online split */}
        <section className="border-y border-line">
          <div className="grid sm:grid-cols-2">
            <div className="p-10 sm:p-14 border-b sm:border-b-0 sm:border-r border-line">
              <p className="tracked-label text-[11px] text-gold mb-3">In Person</p>
              <h2 className="font-display text-3xl mb-4">Brotherhood</h2>
              <p className="text-sm text-ink/60 leading-relaxed mb-6">
                Weekly in-person sessions in San José del Cabo — movement, adventure, and real
                conversation, side by side with a mentor and a group of other boys.
              </p>
              <span className="tracked-label text-[11px] text-ink/40">You&apos;re reading this one</span>
            </div>
            <Link
              href="/online-brotherhood"
              className="group p-10 sm:p-14 flex flex-col hover:bg-ink/[0.02] transition-colors"
            >
              <p className="tracked-label text-[11px] text-blue mb-3">Online</p>
              <h2 className="font-display text-3xl mb-4">Online Brotherhood</h2>
              <p className="text-sm text-ink/60 leading-relaxed mb-6 flex-1">
                Can&apos;t make it in person? The same brotherhood, in a weekly video call — boys
                building community, setting goals, and holding each other accountable, wherever
                they log in from.
              </p>
              <span className="tracked-label text-[11px] group-hover:text-rust transition-colors">
                Learn More →
              </span>
            </Link>
          </div>
        </section>

        {/* Details */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-3">
            {details.map((d) => (
              <div key={d.title} className="border-t border-line pt-6">
                <div className="relative h-64 w-full mb-6">
                  <Image
                    src={d.photo}
                    alt={d.title}
                    fill
                    className="object-cover"
                    style={{ objectPosition: d.photoPosition }}
                  />
                </div>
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
          heading={<>Structure, <span className="italic">not a script.</span></>}
          intro="Every gathering follows the same rhythm — connection, regulation, challenge and reflection — even as the activities themselves change week to week."
          steps={sessionSteps}
          accent="text-gold"
        />

        {/* Experiences & what it cultivates */}
        <section className="bg-ink/[0.03] border-y border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 grid gap-14 md:grid-cols-2">
            <div>
              <p className="tracked-label text-[11px] text-rust mb-5">Experiences we may use</p>
              <ul className="grid gap-y-3 text-sm text-ink/70">
                {experiences.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-line pt-3">
                    <span className="text-gold font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-ink/40 mt-5">
                Activities vary by group, location and age. What matters is how they build
                character, not how many we offer.
              </p>
            </div>
            <div>
              <p className="tracked-label text-[11px] text-rust mb-5">What Brotherhood cultivates</p>
              <ul className="grid gap-y-3 text-sm text-ink/70">
                {cultivates.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-line pt-3">
                    <span className="text-gold font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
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
          <h2 className="font-display text-4xl sm:text-5xl mb-8">Ready for Brotherhood?</h2>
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
