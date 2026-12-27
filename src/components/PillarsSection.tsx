import Image from "next/image";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export const pillars = [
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

export default function PillarsSection({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-end mb-12">
          <div>
            <p className="tracked-label text-[11px] text-gold mb-3">The Stoked philosophy</p>
            <h2 className="font-display text-4xl sm:text-5xl">
              Regulate. <span className="italic">And elevate.</span>
            </h2>
          </div>
          <p className="text-cream/70">
            Every Stoked program — in person, online, or one on one — runs on the same five
            pillars. We use movement, creativity, reflection and real-world action to help young
            men develop self-awareness and take ownership of their lives.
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
  );
}
