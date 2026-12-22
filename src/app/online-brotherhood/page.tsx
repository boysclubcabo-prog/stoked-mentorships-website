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
        accent: "blue",
        intro:
          "Online Brotherhood brings the same pillars — discipline, focus, and real connection — to boys anywhere. Weekly group video sessions guided by real mentors, built around honest conversation, accountability, and community, not just screen time.",
        details: [
          {
            title: "Real Conversation",
            body: "Small group video sessions where boys can be honest about what they're going through, guided by a mentor who's actually listening.",
          },
          {
            title: "Accountability",
            body: "Weekly check-ins and challenges that build the habit of following through — with a group of peers doing the same.",
          },
          {
            title: "Community",
            body: "A brotherhood that doesn't depend on geography — boys supporting boys, wherever they log in from.",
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
