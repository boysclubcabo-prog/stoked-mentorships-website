import type { Metadata } from "next";
import ProgramPage from "@/components/ProgramPage";

export const metadata: Metadata = { title: "Online Brotherhood — Stoked Mentorships" };

export default function OnlineBrotherhood() {
  return (
    <ProgramPage
      content={{
        eyebrow: "Group · Online",
        title: "Online Brotherhood",
        tagline: "The brotherhood, wherever you are.",
        heroPhoto: "/photos/online-brotherhood-call.webp",
        accent: "blue",
        intro:
          "Online Brotherhood brings the same pillars — discipline, focus, and real connection — to boys anywhere. Weekly group video sessions guided by real mentors, where boys build community, set goals together, and challenge each other to follow through — from morning routines to keeping their room clean.",
        details: [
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
        ],
        format: [
          { label: "Format", value: "Weekly group video sessions" },
          { label: "Group size", value: "Small groups, 4–8 boys" },
          { label: "Ages", value: "Boys, 8–17" },
          { label: "Requires", value: "A computer or phone with video" },
        ],
      }}
    />
  );
}
