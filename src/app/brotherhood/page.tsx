import type { Metadata } from "next";
import ProgramPage from "@/components/ProgramPage";

export const metadata: Metadata = { title: "Brotherhood — Stoked Mentorships" };

export default function Brotherhood() {
  return (
    <ProgramPage
      content={{
        eyebrow: "In Person · Boys Club",
        title: "Brotherhood",
        tagline: "Movement, adventure, and human connection as tools for growth.",
        heroPhoto: "/photos/hero-circle.jpg",
        accent: "gold",
        intro:
          "A program designed to help boys grow through movement, creativity, challenges, mentorship, and meaningful connections. We guide boys to find their passions, build character, and take ownership of their lives — rooted in growth, responsibility, and becoming someone others can count on.",
        details: [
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
        ],
        format: [
          { label: "Location", value: "San José del Cabo, Baja California Sur" },
          { label: "Format", value: "In-person, weekly sessions" },
          { label: "Ages", value: "Boys, 8–17" },
          { label: "Includes", value: "MasterMentor workshops, retreats, group activities" },
        ],
      }}
    />
  );
}
